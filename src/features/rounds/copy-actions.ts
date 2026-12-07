"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { listRoundSupplierGroupsByRound } from "@/features/rounds/queries";
import {
  getPermissions,
  requireActiveCompany,
  requireUser,
} from "@/lib/auth/dal";
import { createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * Copiar uma cotação: cria uma nova, em preparação, a partir da original.
 *
 * O que leva: grupos, produtos (quantidade, forma de compra e observação do
 * item) e os fornecedores participantes, cada um com os grupos que cobria.
 * O que fica: respostas, preços, envios, links, decisões de compra, pedidos,
 * data de orçamento e a origem de pesquisa de preços.
 *
 * O que não entra: itens e grupos cancelados, produtos inativados e
 * fornecedores inativos ou sem contato ativo. A cotação nova não poderia ser
 * iniciada com eles. A action devolve a lista do que ficou de fora para a
 * tela avisar, em vez de calar.
 *
 * Como em `createRound`, a montagem é escrita direta e sem transação. Se uma
 * etapa falha depois de a cotação existir, o erro leva o `roundId` para a
 * pessoa abrir a cópia e terminar de montá-la.
 */

export type CopyRoundState = {
  error: string | null;
  savedAt?: number;
  roundId?: string;
  /** O que a cópia deixou para trás, já escrito para a tela. */
  omitidos?: string[];
};

type Supabase = Awaited<ReturnType<typeof createServerSupabaseClient>>;

const copySchema = z.object({
  roundId: z.uuid({ error: "Cotação inválida" }),
  title: z
    .string()
    .trim()
    .min(3, { error: "Dê um título à cotação" })
    .max(120, { error: "Título muito longo" }),
  notes: z
    .string()
    .trim()
    .max(500)
    .optional()
    .transform((v) => (v ? v : null)),
});

function descreverErro(error: { code?: string; message: string }): string {
  if (error.code === "42501" || error.message.includes("row-level security")) {
    return "Seu papel não permite criar cotações.";
  }
  return `Não foi possível copiar: ${error.message}`;
}

type ItemOrigem = {
  group_id: string;
  product_id: string;
  requested_quantity: number;
  notes: string | null;
  purchase_form_id: string | null;
  products: {
    name: string;
    is_active: boolean;
    purchase_unit_id: string;
    pricing_unit_id: string;
    comparison_unit_id: string | null;
  } | null;
};

type FornecedorOrigem = {
  id: string;
  supplier_id: string;
  supplier_contact_id: string | null;
  suppliers: { name: string; status: string } | null;
};

/** Lê a cotação original: grupos, itens e fornecedores ainda ativos nela. */
async function carregarOrigem(
  supabase: Supabase,
  companyId: string,
  roundId: string,
) {
  const [groups, items, suppliers] = await Promise.all([
    supabase
      .from("purchase_round_groups")
      .select("id, name, sort_order")
      .eq("company_id", companyId)
      .eq("purchase_round_id", roundId)
      .neq("status", "cancelled")
      .order("sort_order")
      .order("created_at"),
    supabase
      .from("quotation_items")
      .select(
        `group_id, product_id, requested_quantity, notes, purchase_form_id,
         products!inner ( name, is_active, purchase_unit_id, pricing_unit_id, comparison_unit_id )`,
      )
      .eq("company_id", companyId)
      .eq("purchase_round_id", roundId)
      .neq("commercial_status", "cancelled")
      .order("created_at"),
    supabase
      .from("round_suppliers")
      .select("id, supplier_id, supplier_contact_id, suppliers!inner ( name, status )")
      .eq("company_id", companyId)
      .eq("purchase_round_id", roundId)
      .is("removed_at", null)
      .order("created_at"),
  ]);

  const falha = groups.error ?? items.error ?? suppliers.error;
  if (falha) {
    return {
      ok: false as const,
      error: `Falha ao ler a cotação: ${falha.message}`,
    };
  }

  return {
    ok: true as const,
    groups: groups.data ?? [],
    items: (items.data ?? []) as unknown as ItemOrigem[],
    suppliers: (suppliers.data ?? []) as unknown as FornecedorOrigem[],
  };
}

/**
 * Cria a cópia. Sem nada a avisar, abre a cotação nova; com omissões, devolve o
 * estado para o diálogo mostrar o que ficou de fora antes de a pessoa seguir.
 */
export async function copyRound(
  _prev: CopyRoundState,
  formData: FormData,
): Promise<CopyRoundState> {
  const company = await requireActiveCompany();
  const user = await requireUser();
  const permissions = await getPermissions(company.companyId);
  if (
    !permissions.has("purchase_round.create") ||
    !permissions.has("purchase_round.update")
  ) {
    return { error: "Seu papel não permite criar cotações." };
  }

  const parsed = copySchema.safeParse({
    roundId: formData.get("roundId"),
    title: formData.get("title"),
    notes: formData.get("notes"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createServerSupabaseClient();

  const { data: original, error: originalError } = await supabase
    .from("purchase_rounds")
    .select("id")
    .eq("company_id", company.companyId)
    .eq("id", parsed.data.roundId)
    .maybeSingle();
  if (originalError) return { error: descreverErro(originalError) };
  if (!original) return { error: "Cotação original não encontrada." };

  const origem = await carregarOrigem(
    supabase,
    company.companyId,
    parsed.data.roundId,
  );
  if (!origem.ok) return { error: origem.error };

  const omitidos: string[] = [];

  // Produtos inativados não entram: a cotação nova não poderia ser iniciada.
  const itens = origem.items.filter((item) => {
    if (item.products?.is_active) return true;
    omitidos.push(`Produto inativo: ${item.products?.name ?? "sem nome"}`);
    return false;
  });
  if (itens.length === 0) {
    return { error: "A cotação original não tem produtos ativos para copiar." };
  }

  // Só nascem os grupos que ficaram com algum item.
  const idsDeGrupoUsados = new Set(itens.map((item) => item.group_id));
  const gruposACopiar = origem.groups.filter((g) => idsDeGrupoUsados.has(g.id));

  const { data: nova, error: novaError } = await supabase
    .from("purchase_rounds")
    .insert({
      company_id: company.companyId,
      title: parsed.data.title,
      notes: parsed.data.notes,
      created_by: user.id,
    })
    .select("id")
    .single();
  if (novaError) return { error: descreverErro(novaError) };

  revalidatePath("/compras");
  const falhaParcial = (mensagem: string): CopyRoundState => ({
    error: `A cotação foi criada, mas ${mensagem} Abra a cotação para continuar.`,
    roundId: nova.id,
  });

  const { data: gruposNovos, error: gruposError } = await supabase
    .from("purchase_round_groups")
    .insert(
      gruposACopiar.map((g) => ({
        company_id: company.companyId,
        purchase_round_id: nova.id,
        name: g.name,
        sort_order: g.sort_order,
      })),
    )
    .select("id, name");
  if (gruposError || !gruposNovos) {
    return falhaParcial("os grupos não puderam ser copiados.");
  }

  // O nome é único dentro da cotação, então serve de ponte entre os ids.
  const idNovoPorNome = new Map(gruposNovos.map((g) => [g.name, g.id]));
  const idNovoPorIdAntigo = new Map<string, string>();
  for (const g of gruposACopiar) {
    const idNovo = idNovoPorNome.get(g.name);
    if (idNovo) idNovoPorIdAntigo.set(g.id, idNovo);
  }

  // Unidades: com forma de compra o gatilho da 0128 as recalcula pela forma.
  // Sem forma valem as do produto hoje, não as que o item tinha na época.
  const { error: itensError } = await supabase.from("quotation_items").insert(
    itens.map((item) => ({
      company_id: company.companyId,
      purchase_round_id: nova.id,
      group_id: idNovoPorIdAntigo.get(item.group_id)!,
      product_id: item.product_id,
      requested_quantity: item.requested_quantity,
      purchase_unit_id: item.products!.purchase_unit_id,
      pricing_unit_id: item.products!.pricing_unit_id,
      comparison_unit_id: item.products!.comparison_unit_id,
      purchase_form_id: item.purchase_form_id,
      notes: item.notes,
    })),
  );
  if (itensError) return falhaParcial("os produtos não puderam ser copiados.");

  const fornecedoresAtivos = origem.suppliers.filter((s) => {
    if (s.suppliers?.status === "active") return true;
    omitidos.push(`Fornecedor inativo: ${s.suppliers?.name ?? "sem nome"}`);
    return false;
  });

  if (fornecedoresAtivos.length > 0) {
    const [gruposPorFornecedor, contatosResult] = await Promise.all([
      listRoundSupplierGroupsByRound(company.companyId, parsed.data.roundId),
      supabase
        .from("supplier_contacts")
        .select("id, supplier_id")
        .eq("company_id", company.companyId)
        .eq("is_active", true)
        .in(
          "supplier_id",
          fornecedoresAtivos.map((s) => s.supplier_id),
        )
        .order("is_primary", { ascending: false }),
    ]);
    if (contatosResult.error) {
      return falhaParcial("os contatos dos fornecedores não puderam ser lidos.");
    }

    const contatosPorFornecedor = new Map<string, string[]>();
    for (const c of contatosResult.data ?? []) {
      const lista = contatosPorFornecedor.get(c.supplier_id) ?? [];
      lista.push(c.id);
      contatosPorFornecedor.set(c.supplier_id, lista);
    }

    // Em série: a RPC trava a linha da cotação, e a ordem fica previsível.
    for (const fornecedor of fornecedoresAtivos) {
      const nome = fornecedor.suppliers?.name ?? "sem nome";
      const contatos = contatosPorFornecedor.get(fornecedor.supplier_id) ?? [];
      // O contato da cotação original, se ainda ativo; senão o principal.
      const contatoId =
        fornecedor.supplier_contact_id &&
        contatos.includes(fornecedor.supplier_contact_id)
          ? fornecedor.supplier_contact_id
          : contatos[0];
      if (!contatoId) {
        omitidos.push(`Fornecedor sem contato ativo: ${nome}`);
        continue;
      }

      const idsDosGrupos = (gruposPorFornecedor.get(fornecedor.id) ?? [])
        .map((id) => idNovoPorIdAntigo.get(id))
        .filter((id): id is string => Boolean(id));
      if (idsDosGrupos.length === 0) {
        omitidos.push(`Fornecedor sem grupos copiados: ${nome}`);
        continue;
      }

      const { error: fornecedorError } = await supabase.rpc(
        "rpc_upsert_round_supplier_groups",
        {
          p_company_id: company.companyId,
          p_purchase_round_id: nova.id,
          p_supplier_id: fornecedor.supplier_id,
          p_supplier_contact_id: contatoId,
          p_group_ids: idsDosGrupos,
        },
      );
      if (fornecedorError) {
        omitidos.push(`Fornecedor não vinculado: ${nome}`);
      }
    }
  }

  revalidatePath("/compras");

  if (omitidos.length > 0) {
    return { error: null, savedAt: Date.now(), roundId: nova.id, omitidos };
  }
  redirect(`/compras/${nova.id}`);
}
