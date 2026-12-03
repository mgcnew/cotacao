import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
function load(path, mocks) {
  const { outputText } = ts.transpileModule(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  });
  const loaded = { exports: {} };
  vm.runInNewContext(outputText, {
    module: loaded, exports: loaded.exports, require: (name) => name in mocks ? mocks[name] : require(name),
    Intl, Date, Number, String,
  });
  return loaded.exports;
}
const companyId = "11111111-1111-4111-8111-111111111111";
const roundId = "22222222-2222-4222-8222-222222222222";
const groupId = "33333333-3333-4333-8333-333333333333";
const productId = "44444444-4444-4444-8444-444444444444";
function fixture({ status = "active", activity = false, groupStatus = "open" } = {}) {
  const inserts = [], invalidations = [];
  const client = { from(table) {
    const result = { error: null, data: table === "purchase_rounds" ? { status }
      : table === "purchase_round_groups" ? { status: groupStatus }
      : table === "products" ? { purchase_unit_id: "un", pricing_unit_id: "kg", comparison_unit_id: null }
      : table === "quotation_items" ? { id: "new-item" }
      : table === "round_supplier_groups" ? [{ round_supplier_id: "supplier" }]
      : table === "round_suppliers" ? [{ id: "supplier", first_sent_at: null }]
      : null };
    const chain = { select() { return chain; }, eq() { return chain; }, is() { return chain; }, in() { return chain; },
      insert(payload) { inserts.push({ table, payload }); return chain; },
      maybeSingle: async () => result, single: async () => result,
      then(resolve, reject) { return Promise.resolve(result).then(resolve, reject); },
    };
    return chain;
  } };
  const { addQuotationItem } = load("src/features/rounds/actions.ts", {
    "next/cache": { revalidatePath: (path) => invalidations.push(path) },
    "next/navigation": {},
    "@/features/rounds/groups": { GRUPO_PADRAO: "Geral" },
    "@/features/rounds/queries": { hasRoundSupplierActivity: async () => { if (activity instanceof Error) throw activity; return activity; } },
    "@/features/rounds/supplier-suggestions": {},
    "@/lib/auth/dal": { requireActiveCompany: async () => ({ companyId }) },
    "@/lib/supabase/server": { createServerSupabaseClient: async () => client },
  });
  const form = new FormData();
  for (const [key, value] of Object.entries({ roundId, groupId, productId, quantity: "2,5", purchaseFormId: "" })) form.set(key, value);
  return { run: () => addQuotationItem({ error: null }, form), inserts, invalidations };
}

test("cotação iniciada sem envio aceita produto e o liga ao fornecedor do grupo", async () => {
  const current = fixture();
  assert.equal((await current.run()).error, null);
  assert.equal(current.inserts.length, 2);
  assert.equal(current.inserts[0].payload.requested_quantity, 2.5);
  assert.equal(current.inserts[0].payload.group_id, groupId);
  assert.equal(current.inserts[1].table, "supplier_quotation_items");
  assert.equal(current.inserts[1].payload[0].quotation_item_id, "new-item");
  assert.equal(current.inserts[1].payload[0].added_after_initial_send, false);
  assert.deepEqual(current.invalidations, [`/compras/${roundId}`]);
});

test("rascunho continua aceitando produtos", async () => {
  assert.equal((await fixture({ status: "draft", groupStatus: "draft" }).run()).error, null);
});

test("envio, acesso ou falha ao conferir envios impede inclusão sem qualquer escrita", async () => {
  for (const activity of [true, new Error("Falha ao conferir envios")]) {
    const current = fixture({ activity });
    assert.ok((await current.run()).error);
    assert.equal(current.inserts.length, 0);
  }
});

test("cotações encerradas e grupos fechados não recebem novos produtos", async () => {
  for (const options of [{ status: "completed" }, { status: "cancelled" }, { groupStatus: "closed" }, { groupStatus: "cancelled" }]) {
    const current = fixture(options);
    assert.ok((await current.run()).error);
    assert.equal(current.inserts.length, 0);
  }
});

test("checagem de atividade inclui fornecedores removidos e filtra a empresa e cotação", async () => {
  const calls = [];
  const chain = { select() { return chain; }, eq(...args) { calls.push(["eq", ...args]); return chain; },
    or(value) { calls.push(["or", value]); return chain; }, limit: async () => ({ data: [{ id: "removed-supplier" }], error: null }) };
  const { hasRoundSupplierActivity } = load("src/features/rounds/queries.ts", {
    "server-only": {}, "@/lib/supabase/server": { createServerSupabaseClient: async () => ({ from: () => chain }) },
  });
  assert.equal(await hasRoundSupplierActivity(companyId, roundId), true);
  assert.deepEqual(calls.slice(0, 2), [["eq", "company_id", companyId], ["eq", "purchase_round_id", roundId]]);
  assert.match(calls[2][1], /first_sent_at/);
  assert.match(calls[2][1], /first_accessed_at/);
  assert.match(calls[2][1], /completed_at/);
  assert.doesNotMatch(JSON.stringify(calls), /removed_at/);
});
