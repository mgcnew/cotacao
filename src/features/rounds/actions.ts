"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { GRUPO_PADRAO } from "@/features/rounds/groups";
import {
  hasRoundSupplierActivity,
  listRoundItems,
  listRoundSuppliers,
  listSelectableSuppliers,
} from "@/features/rounds/queries";
import { sugerirFornecedores } from "@/features/rounds/supplier-suggestions";
import { requireActiveCompany, requireUser } from "@/lib/auth/dal";
import { createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * Montagem da Rodada de Compras.
 *
 * As RPCs do projeto cobrem o que vem depois — envio, resposta do fornecedor,
 * negociação, alocação e geração de pedido — porque são operações que tocam
 * várias tabelas de uma vez. A montagem (criar rodada, grupos, itens e
 * participantes) é escrita direta, contida por RLS com `purchase_round.create`
 * e `purchase_round.update`.
 *
 * O schema tem três triggers de integridade que valem lembrar, porque as
 * mensagens deles chegam aqui:
 *  - item precisa pertencer a um grupo da MESMA rodada;
 *  - contato precisa pertencer ao fornecedor informado;
 *  - fornecedor e item precisam ser da MESMA rodada.
 */

export type RoundFormState = {
  error: string | null;
  savedAt?: number;
  /** Id da rodada recém-criada, para quem quiser abri-la em seguida. */
  roundId?: string;
};

function describeWriteError(error: { code?: string; message: string }): string {
  if (error.code === "23505") {
    return "Esse registro já existe nesta rodada.";
  }
  if (error.code === "42501" || error.message.includes("row-level security")) {
    return "Seu papel não permite alterar rodadas de compra.";
  }
  return `Não foi possível salvar: ${error.message}`;
}

const roundSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, { error: "Dê um título à rodada" })
    .max(120, { error: "Título muito longo" }),
  notes: z
    .string()
    .trim()
    .max(500)
    .optional()
    .transform((v) => (v ? v : null)),
  initialSupplierId: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || null)
    .refine((value) => value === null || z.uuid().safeParse(value).success, {
      error: "Fornecedor inicial inválido",
    }),
  initialScheduleId: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || null)
    .refine((value) => value === null || z.uuid().safeParse(value).success, {
      error: "Modelo de compra inválido",
    }),
});

/**
 * Cria a rodada.
 *
 * Para onde ir depois é decisão de quem chamou, não da action: pela página
 * `/compras/nova` o certo é abrir a rodada recém-criada, porque a pessoa foi
 * até lá para montá-la; pelo modal da lista o certo é ficar onde está, com a
 * linha nova já na tabela. Um `redirect()` fixo aqui dentro tornaria o modal
 * impossível — ele arrastaria a tela junto.
 *
 * O campo `apos` carrega essa escolha, e o id volta no estado para quem quiser
 * navegar por conta própria.
 */
export async function createRound(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();
  const user = await requireUser();

  const parsed = roundSchema.safeParse({
    title: formData.get("title"),
    notes: formData.get("notes"),
    initialSupplierId: String(formData.get("initialSupplierId") ?? ""),
    initialScheduleId: String(formData.get("initialScheduleId") ?? ""),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }
  if (parsed.data.initialScheduleId && !parsed.data.initialSupplierId) {
    return { error: "O modelo de compra precisa de um fornecedor." };
  }

  const supabase = await createServerSupabaseClient();
  let initialContactId: string | null = null;
  let templateItems: {
    product_id: string;
    default_quantity: number;
    notes: string | null;
    products: {
      purchase_unit_id: string;
      pricing_unit_id: string;
      comparison_unit_id: string | null;
      is_active: boolean;
    } | null;
  }[] = [];
  if (parsed.data.initialSupplierId) {
    const [{ data: supplier }, { data: contacts }, scheduleResult] =
      await Promise.all([
        supabase
          .from("suppliers")
          .select("id")
          .eq("company_id", company.companyId)
          .eq("id", parsed.data.initialSupplierId)
          .eq("status", "active")
          .maybeSingle(),
        supabase
          .from("supplier_contacts")
          .select("id, is_primary")
          .eq("company_id", company.companyId)
          .eq("supplier_id", parsed.data.initialSupplierId)
          .eq("is_active", true)
          .order("is_primary", { ascending: false })
          .limit(1),
        parsed.data.initialScheduleId
          ? supabase
              .from("supplier_purchase_schedules")
              .select("id")
              .eq("company_id", company.companyId)
              .eq("supplier_id", parsed.data.initialSupplierId)
              .eq("id", parsed.data.initialScheduleId)
              .eq("is_active", true)
              .maybeSingle()
          : Promise.resolve({ data: null, error: null }),
      ]);

    if (!supplier) {
      return { error: "O fornecedor da agenda não está mais ativo." };
    }
    initialContactId = contacts?.[0]?.id ?? null;
    if (!initialContactId) {
      return {
        error:
          "Cadastre um contato ativo no fornecedor antes de criar a cotação.",
      };
    }
    if (parsed.data.initialScheduleId && !scheduleResult.data) {
      return { error: "O modelo de compra não pertence a este fornecedor." };
    }
    if (parsed.data.initialScheduleId) {
      const { data: items, error: itemsError } = await supabase
        .from("supplier_purchase_schedule_items")
        .select(
          `
          product_id,
          default_quantity,
          notes,
          products!supplier_purchase_schedule_items_company_id_product_id_fkey (
            purchase_unit_id,
            pricing_unit_id,
            comparison_unit_id,
            is_active
          )
        `,
        )
        .eq("company_id", company.companyId)
        .eq("schedule_id", parsed.data.initialScheduleId)
        .order("sort_order")
        .order("created_at");
      if (itemsError) {
        return {
          error: `Não foi possível carregar o modelo: ${itemsError.message}`,
        };
      }
      templateItems = (items ?? []) as unknown as typeof templateItems;
    }
  }

  const { data, error } = await supabase
    .from("purchase_rounds")
    .insert({
      company_id: company.companyId,
      title: parsed.data.title,
      notes: parsed.data.notes,
      created_by: user.id,
    })
    .select("id")
    .single();

  if (error) return { error: describeWriteError(error) };

  // A rodada nasce com um grupo, e o produto precisa de um para entrar. Quem
  // está começando não tem por que aprender o que é "grupo" para cotar cinco
  // itens — abre a rodada e já adiciona produto. Quem organiza por grupo
  // renomeia este e cria os outros.
  const { data: defaultGroup, error: defaultGroupError } = await supabase
    .from("purchase_round_groups")
    .insert({
      company_id: company.companyId,
      purchase_round_id: data.id,
      name: GRUPO_PADRAO,
    })
    .select("id")
    .single();

  if (defaultGroupError || !defaultGroup) {
    revalidatePath("/compras");
    return {
      error:
        "A rodada foi criada, mas o grupo inicial não pôde ser preparado. Abra a rodada para continuar.",
      roundId: data.id,
    };
  }

  const activeTemplateItems = templateItems.filter(
    (item) => item.products?.is_active,
  );
  if (activeTemplateItems.length > 0) {
    const { error: templateError } = await supabase
      .from("quotation_items")
      .insert(
        activeTemplateItems.map((item) => ({
          company_id: company.companyId,
          purchase_round_id: data.id,
          group_id: defaultGroup.id,
          product_id: item.product_id,
          requested_quantity: item.default_quantity,
          purchase_unit_id: item.products!.purchase_unit_id,
          pricing_unit_id: item.products!.pricing_unit_id,
          comparison_unit_id: item.products!.comparison_unit_id,
          notes: item.notes,
        })),
      );
    if (templateError) {
      revalidatePath("/compras");
      return {
        error:
          "A rodada foi criada, mas os produtos do modelo não puderam ser adicionados. Abra a rodada para continuar.",
        roundId: data.id,
      };
    }
  }

  if (parsed.data.initialSupplierId && initialContactId) {
    const { error: supplierError } = await supabase.rpc(
      "rpc_upsert_round_supplier_groups",
      {
        p_company_id: company.companyId,
        p_purchase_round_id: data.id,
        p_supplier_id: parsed.data.initialSupplierId,
        p_supplier_contact_id: initialContactId,
        p_group_ids: [defaultGroup.id],
      },
    );
    if (supplierError) {
      revalidatePath("/compras");
      return {
        error:
          "A rodada e os produtos foram criados, mas o fornecedor não pôde ser vinculado. Abra a rodada para continuar.",
        roundId: data.id,
      };
    }
  }

  revalidatePath("/compras");

  if (formData.get("apos") === "abrir") {
    redirect(`/compras/${data.id}`);
  }
  return { error: null, savedAt: Date.now(), roundId: data.id };
}

/**
 * O grupo onde o produto cai quando ninguém escolheu um.
 *
 * Existe como rede: rodadas criadas antes deste comportamento não têm o grupo
 * padrão, e o insert de `createRound` pode falhar sem derrubar a criação. Em
 * qualquer um dos casos, adicionar um produto continua funcionando.
 */
async function grupoPadrao(
  companyId: string,
  roundId: string,
): Promise<{ id: string } | { erro: string }> {
  const supabase = await createServerSupabaseClient();

  const { data: existentes, error: leituraErro } = await supabase
    .from("purchase_round_groups")
    .select("id, name")
    .eq("company_id", companyId)
    .eq("purchase_round_id", roundId)
    .order("created_at", { ascending: true });

  if (leituraErro) {
    return { erro: `Falha ao carregar os grupos: ${leituraErro.message}` };
  }

  const jaTem =
    existentes?.find((g) => g.name === GRUPO_PADRAO) ?? existentes?.[0];
  if (jaTem) return { id: jaTem.id };

  const { data: criado, error } = await supabase
    .from("purchase_round_groups")
    .insert({
      company_id: companyId,
      purchase_round_id: roundId,
      name: GRUPO_PADRAO,
    })
    .select("id")
    .single();

  if (error) return { erro: describeWriteError(error) };
  return { id: criado.id };
}

export async function createRoundGroup(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      name: z
        .string()
        .trim()
        .min(2, { error: "Informe o nome do grupo" })
        .max(80, { error: "Nome muito longo" }),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      name: formData.get("name"),
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("purchase_round_groups").insert({
    company_id: company.companyId,
    purchase_round_id: parsed.data.roundId,
    name: parsed.data.name,
  });

  if (error) {
    return {
      error:
        error.code === "23505"
          ? "Esta rodada já tem um grupo com esse nome."
          : describeWriteError(error),
    };
  }

  revalidatePath(`/compras/${parsed.data.roundId}`);
  return { error: null, savedAt: Date.now() };
}

/**
 * Adiciona um produto à rodada.
 *
 * As unidades vêm do cadastro do produto e ficam COPIADAS no item: se o
 * produto for reconfigurado depois, a rodada antiga continua contando a
 * história do jeito que ela aconteceu.
 */
export async function addQuotationItem(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      // Sem grupo é o caso comum: a tela só pergunta isso quando a rodada tem
      // mais de um, e aí cai no padrão logo abaixo. Vazio, e não ausente —
      // `formData.get` de um campo que não existe devolve `null`, que
      // `.optional()` recusaria; a normalização é no `safeParse`.
      groupId: z.union([z.uuid({ error: "Grupo inválido" }), z.literal("")]),
      productId: z.uuid({ error: "Escolha o produto" }),
      quantity: z
        .string()
        .trim()
        .min(1, { error: "Informe a quantidade" })
        .transform((v) => Number(v.replace(/\./g, "").replace(",", ".")))
        .refine((v) => Number.isFinite(v) && v > 0, {
          error: "Quantidade deve ser maior que zero",
        }),
      // Vazio é a forma padrão do produto.
      purchaseFormId: z.union([z.uuid(), z.literal("")]),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      groupId: formData.get("groupId") ?? "",
      productId: formData.get("productId"),
      quantity: formData.get("quantity"),
      purchaseFormId: formData.get("purchaseFormId") ?? "",
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createServerSupabaseClient();
  const { data: round, error: roundError } = await supabase
    .from("purchase_rounds")
    .select("status")
    .eq("company_id", company.companyId)
    .eq("id", parsed.data.roundId)
    .maybeSingle();
  if (roundError) return { error: `Falha ao carregar a cotação: ${roundError.message}` };
  if (!round) return { error: "Cotação não encontrada." };
  if (round.status !== "draft" && round.status !== "active") {
    return { error: "Cotação encerrada não permite adicionar produtos." };
  }
  try {
    if (await hasRoundSupplierActivity(company.companyId, parsed.data.roundId)) {
      return { error: "A cotação já foi enviada ou acessada por um fornecedor. Não é possível adicionar produtos por aqui." };
    }
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Não foi possível conferir os envios da cotação." };
  }

  let groupId: string = parsed.data.groupId;
  if (!groupId) {
    const grupo = await grupoPadrao(company.companyId, parsed.data.roundId);
    if ("erro" in grupo) return { error: grupo.erro };
    groupId = grupo.id;
  }

  const { data: group, error: groupError } = await supabase
    .from("purchase_round_groups")
    .select("status")
    .eq("company_id", company.companyId)
    .eq("purchase_round_id", parsed.data.roundId)
    .eq("id", groupId)
    .maybeSingle();
  if (groupError) return { error: `Falha ao carregar o grupo: ${groupError.message}` };
  if (!group || !["draft", "open"].includes(group.status)) {
    return { error: "Escolha um grupo aberto desta cotação." };
  }

  const { data: product, error: productError } = await supabase
    .from("products")
    .select("purchase_unit_id, pricing_unit_id, comparison_unit_id")
    .eq("company_id", company.companyId)
    .eq("id", parsed.data.productId)
    .maybeSingle();

  if (productError) {
    return { error: `Falha ao carregar o produto: ${productError.message}` };
  }
  if (!product) {
    return { error: "Produto não encontrado nesta empresa." };
  }

  const { data: item, error } = await supabase
    .from("quotation_items")
    .insert({
      company_id: company.companyId,
      purchase_round_id: parsed.data.roundId,
      group_id: groupId,
      product_id: parsed.data.productId,
      requested_quantity: parsed.data.quantity,
      // Com forma, o gatilho da 0128 troca as três pelas da forma.
      purchase_unit_id: product.purchase_unit_id,
      pricing_unit_id: product.pricing_unit_id,
      comparison_unit_id: product.comparison_unit_id,
      purchase_form_id: parsed.data.purchaseFormId || null,
    })
    .select("id")
    .single();

  if (error) return { error: describeWriteError(error) };

  await linkItemToRoundSuppliers(parsed.data.roundId, item.id, groupId);

  revalidatePath(`/compras/${parsed.data.roundId}`);
  return { error: null, savedAt: Date.now() };
}

/**
 * Liga um item novo somente aos fornecedores atribuídos ao grupo dele.
 *
 * Quem já recebeu o link é marcado com `added_after_initial_send`, que é como
 * o schema registra "isto entrou depois" — o documento mestre pede que itens
 * acrescentados sejam destacados para o fornecedor, e sem essa marca não teria
 * como saber quais são.
 */
async function linkItemToRoundSuppliers(
  roundId: string,
  itemId: string,
  groupId: string,
) {
  const company = await requireActiveCompany();
  const supabase = await createServerSupabaseClient();

  const { data: assignments } = await supabase
    .from("round_supplier_groups")
    .select("round_supplier_id")
    .eq("company_id", company.companyId)
    .eq("group_id", groupId)
    .is("removed_at", null);

  const assignedIds = (assignments ?? []).map((row) => row.round_supplier_id);
  if (assignedIds.length === 0) return;

  const { data: roundSuppliers } = await supabase
    .from("round_suppliers")
    .select("id, first_sent_at")
    .eq("company_id", company.companyId)
    .eq("purchase_round_id", roundId)
    .in("id", assignedIds)
    .is("removed_at", null);

  if (!roundSuppliers || roundSuppliers.length === 0) return;

  await supabase.from("supplier_quotation_items").insert(
    roundSuppliers.map((rs) => ({
      company_id: company.companyId,
      round_supplier_id: rs.id,
      quotation_item_id: itemId,
      added_after_initial_send: rs.first_sent_at !== null,
    })),
  );
}

/**
 * Coloca um fornecedor na rodada e materializa os grupos escolhidos.
 *
 * O contato principal ativo é escolhido automaticamente: é para ele que o link
 * da cotação vai.
 */
export async function addRoundSupplier(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      supplierId: z.uuid({ error: "Escolha o fornecedor" }),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      supplierId: formData.get("supplierId"),
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createServerSupabaseClient();

  const { data: contacts } = await supabase
    .from("supplier_contacts")
    .select("id, is_primary")
    .eq("company_id", company.companyId)
    .eq("supplier_id", parsed.data.supplierId)
    .eq("is_active", true)
    .order("is_primary", { ascending: false })
    .limit(1);

  const contactId = contacts?.[0]?.id ?? null;
  if (!contactId) {
    return {
      error: "Este fornecedor não tem contato ativo. Cadastre um antes.",
    };
  }

  let groupIds = formData.getAll("groupId").map(String).filter(Boolean);
  if (groupIds.length === 0) {
    const { data: groups, error: groupsError } = await supabase
      .from("purchase_round_groups")
      .select("id")
      .eq("company_id", company.companyId)
      .eq("purchase_round_id", parsed.data.roundId)
      .in("status", ["draft", "open"]);

    if (groupsError) {
      return { error: `Falha ao carregar os grupos: ${groupsError.message}` };
    }
    groupIds = (groups ?? []).map((group) => group.id);
  }

  const { error } = await supabase.rpc("rpc_upsert_round_supplier_groups", {
    p_company_id: company.companyId,
    p_purchase_round_id: parsed.data.roundId,
    p_supplier_id: parsed.data.supplierId,
    p_supplier_contact_id: contactId,
    p_group_ids: groupIds,
  });

  if (error) return { error: descreverErroDeRpc(error.message) };

  revalidateRoundPaths(parsed.data.roundId);
  return { error: null, savedAt: Date.now() };
}

/**
 * Convida os fornecedores sugeridos, já com os grupos que cada um cobre.
 *
 * A tela só diz QUEM; o que cada um recebe é recalculado aqui, a partir do que a
 * rodada pede agora. Assim um convite feito com a tela velha (um produto saiu,
 * um grupo mudou) não grava uma distribuição que já não vale, e ninguém fora das
 * sugestões atuais entra por um formulário forjado.
 */
export async function convidarFornecedoresSugeridos(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      supplierIds: z
        .array(z.uuid())
        .min(1, "Escolha ao menos um fornecedor")
        .max(30, "Convide até 30 fornecedores por vez"),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      supplierIds: formData.getAll("supplierId"),
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const [items, roundSuppliers, selecionaveis] = await Promise.all([
    listRoundItems(company.companyId, parsed.data.roundId),
    listRoundSuppliers(company.companyId, parsed.data.roundId),
    listSelectableSuppliers(company.companyId),
  ]);

  const { sugestoes } = await sugerirFornecedores({
    companyId: company.companyId,
    items,
    candidatos: selecionaveis.map((s) => ({ id: s.id, name: s.name })),
    convidados: new Set(roundSuppliers.map((rs) => rs.supplier_id)),
  });
  const pedidos = new Set(parsed.data.supplierIds);
  const aConvidar = sugestoes.filter((s) => pedidos.has(s.supplierId));
  if (aConvidar.length === 0) {
    return {
      error:
        "Estes fornecedores já foram convidados ou deixaram de ser sugeridos.",
    };
  }

  const supabase = await createServerSupabaseClient();
  const resultados = await Promise.all(
    aConvidar.map(async (sugestao) => {
      const contato = selecionaveis.find((s) => s.id === sugestao.supplierId)
        ?.contacts[0];
      if (!contato) return `${sugestao.name}: sem contato ativo.`;

      const { error } = await supabase.rpc("rpc_upsert_round_supplier_groups", {
        p_company_id: company.companyId,
        p_purchase_round_id: parsed.data.roundId,
        p_supplier_id: sugestao.supplierId,
        p_supplier_contact_id: contato.id,
        p_group_ids: sugestao.groupIds,
      });
      return error
        ? `${sugestao.name}: ${descreverErroDeRpc(error.message)}`
        : null;
    }),
  );
  const falhas = resultados.filter((r): r is string => r !== null);

  revalidateRoundPaths(parsed.data.roundId);
  if (falhas.length > 0) {
    const convidados = aConvidar.length - falhas.length;
    return {
      error: `${convidados > 0 ? `${convidados} convidado(s). ` : ""}Não foi possível convidar: ${falhas.join(" ")}`,
    };
  }
  return { error: null, savedAt: Date.now() };
}

/** Salva contato e grupos de um fornecedor novo ou já participante. */
export async function upsertRoundSupplierGroups(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      supplierId: z.uuid({ error: "Escolha o fornecedor" }),
      contactId: z.uuid({ error: "Escolha o contato" }),
      groupIds: z.array(z.uuid()).min(1, "Escolha ao menos um grupo"),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      supplierId: formData.get("supplierId"),
      contactId: formData.get("contactId"),
      groupIds: formData.getAll("groupId"),
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.rpc("rpc_upsert_round_supplier_groups", {
    p_company_id: company.companyId,
    p_purchase_round_id: parsed.data.roundId,
    p_supplier_id: parsed.data.supplierId,
    p_supplier_contact_id: parsed.data.contactId,
    p_group_ids: parsed.data.groupIds,
  });

  if (error) return { error: descreverErroDeRpc(error.message) };

  revalidateRoundPaths(parsed.data.roundId);
  return { error: null, savedAt: Date.now() };
}

/** Retira a participação, revoga o link e preserva todo o histórico. */
export async function removeRoundSupplier(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      roundSupplierId: z.uuid({ error: "Fornecedor inválido" }),
      reason: z
        .string()
        .trim()
        .min(3, "Informe o motivo da retirada")
        .max(500, "Motivo muito longo"),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      roundSupplierId: formData.get("roundSupplierId"),
      reason: formData.get("reason"),
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.rpc("rpc_remove_round_supplier", {
    p_company_id: company.companyId,
    p_round_supplier_id: parsed.data.roundSupplierId,
    p_reason: parsed.data.reason,
  });

  if (error) return { error: descreverErroDeRpc(error.message) };

  revalidateRoundPaths(parsed.data.roundId);
  return { error: null, savedAt: Date.now() };
}

function revalidateRoundPaths(roundId: string) {
  revalidatePath(`/compras/${roundId}`);
  revalidatePath(`/compras/${roundId}/comparacao`);
  revalidatePath(`/compras/${roundId}/alocacao`);
  revalidatePath("/compras");
}

/**
 * O ciclo de vida da rodada mora no banco.
 *
 * Iniciar, fechar um grupo, concluir e cancelar são transições que tocam várias
 * tabelas de uma vez — status da rodada, status dos grupos, situação comercial
 * dos itens, vínculos com o fornecedor e tokens públicos. Feitas daqui seriam
 * cinco escritas sem transação: se a terceira falhasse, a rodada ficaria num
 * estado que nenhuma tela sabe desenhar.
 *
 * A 0034 tem as cinco RPCs, cada uma checando a própria permissão por dentro.
 * O que sobra aqui é traduzir a exceção do Postgres em uma frase que uma pessoa
 * lê — e devolvê-la como estado, para o erro aparecer ao lado do botão em vez
 * de virar página de erro.
 */
function descreverErroDeRpc(mensagem: string): string {
  // `require_permission` levanta "Permissão negada: chave", que é preciso mas
  // não ajuda quem lê. As demais mensagens já foram escritas para a tela.
  if (mensagem.startsWith("Permissão negada")) {
    return "Seu papel não permite esta ação.";
  }
  return mensagem;
}

/** Passa a rodada de rascunho para em andamento, abrindo os grupos junto. */
export async function activateRound(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const roundId = String(formData.get("roundId") ?? "");
  if (!roundId) return { error: "Rodada inválida." };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.rpc("rpc_activate_round", {
    p_company_id: company.companyId,
    p_purchase_round_id: roundId,
  });

  if (error) return { error: descreverErroDeRpc(error.message) };

  revalidatePath(`/compras/${roundId}`);
  revalidatePath("/compras");
  return { error: null, savedAt: Date.now() };
}

/**
 * Fecha um grupo: decidi o que fazer aqui, o resto não vai ser comprado.
 *
 * O grupo anda sozinho — é o que a seção 6 do documento mestre pede. Fechar um
 * não encerra a rodada; os outros continuam recebendo preço.
 */
export async function closeRoundGroup(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const roundId = String(formData.get("roundId") ?? "");
  const groupId = String(formData.get("groupId") ?? "");
  if (!roundId || !groupId) return { error: "Grupo inválido." };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.rpc("rpc_close_round_group", {
    p_company_id: company.companyId,
    p_group_id: groupId,
  });

  if (error) return { error: descreverErroDeRpc(error.message) };

  revalidatePath(`/compras/${roundId}`);
  revalidatePath("/compras");
  return { error: null, savedAt: Date.now() };
}

/** Cancela um grupo: isto não vale. Recusado se já houver compra decidida. */
export async function cancelRoundGroup(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const roundId = String(formData.get("roundId") ?? "");
  const groupId = String(formData.get("groupId") ?? "");
  if (!roundId || !groupId) return { error: "Grupo inválido." };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.rpc("rpc_cancel_round_group", {
    p_company_id: company.companyId,
    p_group_id: groupId,
  });

  if (error) return { error: descreverErroDeRpc(error.message) };

  revalidatePath(`/compras/${roundId}`);
  revalidatePath("/compras");
  return { error: null, savedAt: Date.now() };
}

/**
 * Conclui a rodada.
 *
 * Encerra o que ficou em aberto e revoga os links: rodada concluída não recebe
 * mais resposta. A tela diz quantos itens vão fechar sem compra antes de
 * perguntar — a confirmação não pode ser uma surpresa.
 */
export async function completeRound(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const roundId = String(formData.get("roundId") ?? "");
  if (!roundId) return { error: "Rodada inválida." };

  const budgetDate = String(formData.get("budgetDate") ?? "").trim();
  if (budgetDate && !z.iso.date().safeParse(budgetDate).success) {
    return { error: "Informe uma data válida para o orçamento." };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.rpc("rpc_complete_round", {
    p_company_id: company.companyId,
    p_purchase_round_id: roundId,
    p_budget_date: budgetDate || null,
  });

  if (error) return { error: descreverErroDeRpc(error.message) };

  revalidatePath(`/compras/${roundId}`);
  revalidatePath("/compras");
  return { error: null, savedAt: Date.now() };
}

/**
 * Cancela a rodada.
 *
 * Exige motivo, e o banco recusa se ela já gerou pedido: cancelar diz "isto
 * nunca aconteceu", e um fornecedor esperando mercadoria diz o contrário.
 */
export async function cancelRound(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const roundId = String(formData.get("roundId") ?? "");
  const reason = String(formData.get("reason") ?? "").trim();
  if (!roundId) return { error: "Rodada inválida." };
  if (reason.length < 3) return { error: "Informe o motivo do cancelamento." };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.rpc("rpc_cancel_round", {
    p_company_id: company.companyId,
    p_purchase_round_id: roundId,
    p_reason: reason,
  });

  if (error) return { error: descreverErroDeRpc(error.message) };

  revalidatePath(`/compras/${roundId}`);
  revalidatePath("/compras");
  return { error: null, savedAt: Date.now() };
}

/**
 * Corrige título e observações da rodada.
 *
 * Não exige rascunho: título e observação são como a rodada é chamada aqui
 * dentro, e não fazem parte do que o fornecedor recebeu. Rodada encerrada,
 * sim, fica intocada — histórico não se reescreve.
 */
export async function updateRound(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      title: z
        .string()
        .trim()
        .min(3, { error: "Dê um título à rodada" })
        .max(120, { error: "Título muito longo" }),
      notes: z
        .string()
        .trim()
        .max(500)
        .optional()
        .transform((v) => (v ? v : null)),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      title: formData.get("title"),
      notes: formData.get("notes"),
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("purchase_rounds")
    .update({ title: parsed.data.title, notes: parsed.data.notes,
      show_supplier_price_feedback: formData.get("showSupplierPriceFeedback") === "on",
    })
    .eq("company_id", company.companyId)
    .eq("id", parsed.data.roundId)
    .in("status", ["draft", "active"])
    .select("id");

  if (error) return { error: describeWriteError(error) };
  if (!data || data.length === 0) {
    return { error: "Rodada encerrada não pode ser editada." };
  }

  revalidatePath(`/compras/${parsed.data.roundId}`);
  revalidatePath("/compras");
  return { error: null, savedAt: Date.now() };
}

/**
 * Confere se a rodada ainda está em preparação.
 *
 * A regra é a da seção 6.4 do documento mestre: antes do envio, edição livre;
 * depois, alteração controlada. Enquanto o fluxo controlado não existe, mexer
 * em item e grupo para no rascunho — e a checagem é feita com o client do
 * usuário, ou seja, passando pela RLS.
 */
async function assertRoundIsDraft(
  companyId: string,
  roundId: string,
): Promise<string | null> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("purchase_rounds")
    .select("status")
    .eq("company_id", companyId)
    .eq("id", roundId)
    .maybeSingle();

  if (error) return `Falha ao carregar a rodada: ${error.message}`;
  if (!data) return "Rodada não encontrada.";
  if (data.status !== "draft") {
    return "A rodada já foi iniciada. Itens e grupos não mudam mais por aqui.";
  }
  return null;
}

/**
 * Fixa a quantidade de um produto na rodada em preparação (zero tira).
 *
 * É o que a montagem no celular chama a cada toque em + ou −, no mesmo molde de
 * `setShoppingListItemQuantity`: valor absoluto, porque a tela manda só o
 * último depois de uma pausa, e sem revalidar — refazer a Central a cada toque
 * travaria quem está adicionando em sequência. A tela chama `refreshRound` ao
 * terminar.
 *
 * Produto que ainda não está na rodada entra no grupo padrão, como no
 * formulário quando a rodada tem um grupo só.
 */
export async function setRoundItemQuantity(
  roundId: string,
  productId: string,
  quantity: number,
  /** Forma de compra ("cx"); nula é a unidade de compra do produto. */
  purchaseFormId: string | null = null,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();
  const parsed = z
    .object({
      roundId: z.uuid(),
      productId: z.uuid(),
      quantity: z.number().min(0).max(99_999),
      purchaseFormId: z.uuid().nullable(),
    })
    .safeParse({
      roundId,
      productId,
      quantity: Math.round(quantity * 1000) / 1000,
      purchaseFormId,
    });
  if (!parsed.success) return { error: "Quantidade inválida." };

  const impedimento = await assertRoundIsDraft(company.companyId, roundId);
  if (impedimento) return { error: impedimento };

  const supabase = await createServerSupabaseClient();
  const { data: current, error: readError } = await supabase
    .from("quotation_items")
    .select("id")
    .eq("company_id", company.companyId)
    .eq("purchase_round_id", roundId)
    .eq("product_id", productId)
    // "2 cx" e "5 un" do mesmo produto são itens diferentes.
    .filter("purchase_form_id", purchaseFormId ? "eq" : "is", purchaseFormId)
    .eq("commercial_status", "open")
    .order("created_at")
    .limit(1)
    .maybeSingle();
  if (readError) {
    return { error: `Falha ao carregar o item: ${readError.message}` };
  }

  if (parsed.data.quantity === 0) {
    if (!current) return { error: null, savedAt: Date.now() };
    const removal = new FormData();
    removal.set("roundId", roundId);
    removal.set("itemId", current.id);
    return removeQuotationItem({ error: null }, removal);
  }

  if (current) {
    const { error } = await supabase
      .from("quotation_items")
      .update({ requested_quantity: parsed.data.quantity })
      .eq("company_id", company.companyId)
      .eq("id", current.id)
      .eq("commercial_status", "open");
    if (error) return { error: describeWriteError(error) };
    return { error: null, savedAt: Date.now() };
  }

  const grupo = await grupoPadrao(company.companyId, roundId);
  if ("erro" in grupo) return { error: grupo.erro };

  const { data: product, error: productError } = await supabase
    .from("products")
    .select("purchase_unit_id, pricing_unit_id, comparison_unit_id")
    .eq("company_id", company.companyId)
    .eq("id", productId)
    .maybeSingle();
  if (productError || !product) {
    return { error: "Produto não encontrado nesta empresa." };
  }

  const { data: item, error } = await supabase
    .from("quotation_items")
    .insert({
      company_id: company.companyId,
      purchase_round_id: roundId,
      group_id: grupo.id,
      product_id: productId,
      requested_quantity: parsed.data.quantity,
      purchase_unit_id: product.purchase_unit_id,
      pricing_unit_id: product.pricing_unit_id,
      comparison_unit_id: product.comparison_unit_id,
      // Com forma, o gatilho da 0128 troca as três pelas da forma.
      purchase_form_id: purchaseFormId,
    })
    .select("id")
    .single();
  if (error) return { error: describeWriteError(error) };

  await linkItemToRoundSuppliers(roundId, item.id, grupo.id);
  return { error: null, savedAt: Date.now() };
}

/**
 * O + e − de um item já na rodada, pela linha e não pelo produto: "2 cx" e
 * "5 un" do mesmo produto são itens diferentes. Zero tira o item.
 */
export async function setRoundLineQuantity(
  roundId: string,
  itemId: string,
  quantity: number,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();
  const parsed = z
    .object({
      roundId: z.uuid(),
      itemId: z.uuid(),
      quantity: z.number().min(0).max(99_999),
    })
    .safeParse({
      roundId,
      itemId,
      quantity: Math.round(quantity * 1000) / 1000,
    });
  if (!parsed.success) return { error: "Quantidade inválida." };

  if (parsed.data.quantity === 0) {
    const removal = new FormData();
    removal.set("roundId", roundId);
    removal.set("itemId", itemId);
    return removeQuotationItem({ error: null }, removal);
  }

  const impedimento = await assertRoundIsDraft(company.companyId, roundId);
  if (impedimento) return { error: impedimento };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("quotation_items")
    .update({ requested_quantity: parsed.data.quantity })
    .eq("company_id", company.companyId)
    .eq("id", parsed.data.itemId)
    .eq("purchase_round_id", parsed.data.roundId)
    .eq("commercial_status", "open");
  if (error) return { error: describeWriteError(error) };
  return { error: null, savedAt: Date.now() };
}

/** Atualiza a Central depois de uma sequência de `setRoundItemQuantity`. */
export async function refreshRound(roundId: string) {
  await requireActiveCompany();
  revalidatePath(`/compras/${roundId}`);
  revalidatePath("/compras");
}

/** Corrige quantidade e grupo de um item, enquanto a rodada é rascunho. */
export async function updateQuotationItem(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      itemId: z.uuid({ error: "Item inválido" }),
      groupId: z.uuid({ error: "Escolha o grupo" }),
      quantity: z
        .string()
        .trim()
        .min(1, { error: "Informe a quantidade" })
        .transform((v) => Number(v.replace(/\./g, "").replace(",", ".")))
        .refine((v) => Number.isFinite(v) && v > 0, {
          error: "Quantidade deve ser maior que zero",
        }),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      itemId: formData.get("itemId"),
      groupId: formData.get("groupId"),
      quantity: formData.get("quantity"),
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const impedimento = await assertRoundIsDraft(
    company.companyId,
    parsed.data.roundId,
  );
  if (impedimento) return { error: impedimento };

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("quotation_items")
    .update({
      requested_quantity: parsed.data.quantity,
      group_id: parsed.data.groupId,
    })
    .eq("company_id", company.companyId)
    .eq("id", parsed.data.itemId)
    .eq("purchase_round_id", parsed.data.roundId)
    .eq("commercial_status", "open")
    .select("id");

  if (error) return { error: describeWriteError(error) };
  if (!data || data.length === 0) {
    return { error: "Este item não está mais aberto para edição." };
  }

  revalidatePath(`/compras/${parsed.data.roundId}`);
  return { error: null, savedAt: Date.now() };
}

/**
 * Tira um item da rodada.
 *
 * Duas escritas, e as duas importam: `commercial_status = 'cancelled'` põe o
 * item fora do fluxo comercial, e `removed_at` nos vínculos o esconde do link
 * de cada fornecedor — a RPC pública filtra por `removed_at is null`. Marcar
 * só o status deixaria o item visível para quem fosse cotar.
 *
 * Cancelar em vez de apagar é a regra da casa: a decisão de tirar o item fica
 * no histórico, e nenhuma tabela tem grant de DELETE.
 */
export async function removeQuotationItem(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const roundId = String(formData.get("roundId") ?? "");
  const itemId = String(formData.get("itemId") ?? "");
  if (!roundId || !itemId) return { error: "Item inválido." };

  const impedimento = await assertRoundIsDraft(company.companyId, roundId);
  if (impedimento) return { error: impedimento };

  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("quotation_items")
    .update({ commercial_status: "cancelled" })
    .eq("company_id", company.companyId)
    .eq("id", itemId)
    .eq("purchase_round_id", roundId)
    .eq("commercial_status", "open")
    .select("id");

  if (error) return { error: describeWriteError(error) };
  if (!data || data.length === 0) {
    return { error: "Este item já saiu da rodada." };
  }

  const { error: linkError } = await supabase
    .from("supplier_quotation_items")
    .update({ removed_at: new Date().toISOString() })
    .eq("company_id", company.companyId)
    .eq("quotation_item_id", itemId)
    .is("removed_at", null);

  if (linkError) {
    return {
      error: `Item saiu da rodada, mas continua no link dos fornecedores: ${linkError.message}`,
    };
  }

  revalidatePath(`/compras/${roundId}`);
  revalidatePath("/compras");
  return { error: null, savedAt: Date.now() };
}

/** Renomeia um grupo, enquanto a rodada é rascunho. */
export async function renameRoundGroup(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      groupId: z.uuid({ error: "Grupo inválido" }),
      name: z
        .string()
        .trim()
        .min(2, { error: "Informe o nome do grupo" })
        .max(80, { error: "Nome muito longo" }),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      groupId: formData.get("groupId"),
      name: formData.get("name"),
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const impedimento = await assertRoundIsDraft(
    company.companyId,
    parsed.data.roundId,
  );
  if (impedimento) return { error: impedimento };

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("purchase_round_groups")
    .update({ name: parsed.data.name })
    .eq("company_id", company.companyId)
    .eq("id", parsed.data.groupId)
    .eq("purchase_round_id", parsed.data.roundId);

  if (error) {
    return {
      error:
        error.code === "23505"
          ? "Esta rodada já tem um grupo com esse nome."
          : describeWriteError(error),
    };
  }

  revalidatePath(`/compras/${parsed.data.roundId}`);
  return { error: null, savedAt: Date.now() };
}

/**
 * Troca o contato que recebe a cotação daquele fornecedor.
 *
 * `addRoundSupplier` escolhe o contato principal sozinho, e até agora não havia
 * como corrigir — apesar de a seção 5.2 existir justamente porque fornecedor
 * tem vários contatos. Vale também depois de iniciada: mudar o destinatário não
 * muda o que está sendo cotado.
 *
 * O contato precisa ser DAQUELE fornecedor, e é o trigger de integridade do
 * schema que garante isso; a mensagem dele é traduzida aqui.
 */
export async function updateRoundSupplierContact(
  _prev: RoundFormState,
  formData: FormData,
): Promise<RoundFormState> {
  const company = await requireActiveCompany();

  const parsed = z
    .object({
      roundId: z.uuid({ error: "Rodada inválida" }),
      roundSupplierId: z.uuid({ error: "Fornecedor inválido" }),
      contactId: z.uuid({ error: "Escolha o contato" }),
    })
    .safeParse({
      roundId: formData.get("roundId"),
      roundSupplierId: formData.get("roundSupplierId"),
      contactId: formData.get("contactId"),
    });

  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("round_suppliers")
    .update({ supplier_contact_id: parsed.data.contactId })
    .eq("company_id", company.companyId)
    .eq("id", parsed.data.roundSupplierId)
    .eq("purchase_round_id", parsed.data.roundId)
    .select("id");

  if (error) {
    if (error.message.includes("contato")) {
      return { error: "Este contato não é deste fornecedor." };
    }
    return { error: describeWriteError(error) };
  }
  if (!data || data.length === 0) {
    return { error: "Fornecedor não encontrado nesta rodada." };
  }

  revalidatePath(`/compras/${parsed.data.roundId}`);
  return { error: null, savedAt: Date.now() };
}
