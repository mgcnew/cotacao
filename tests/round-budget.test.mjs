import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
function loadSource(path, mocks = {}, expose = "") {
  const source = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const loadedModule = { exports: {} };
  const localRequire = (name) => name in mocks ? mocks[name] : name === "server-only" ? {} : name.startsWith("@/")
    ? loadSource(`src/${name.slice(2)}.ts`)
    : require(name);
  vm.runInNewContext(outputText + expose, { module: loadedModule, exports: loadedModule.exports, require: localRequire, Intl, Date });
  return loadedModule.exports;
}
const { budgetOfferPrice, budgetOfferLabel } = loadSource("src/features/rounds/budget-document.ts");
const { renderRoundBudgetHtml } = loadSource("src/features/rounds/budget-html.ts");

test("orçamento usa preço vigente, preserva zero e distingue ausência de disponibilidade", () => {
  const offer = { quotedPrice: 12, finalPrice: 10, doesNotSupply: false, isAvailable: true };
  assert.equal(budgetOfferPrice(offer), 10);
  assert.equal(budgetOfferPrice({ ...offer, finalPrice: 0 }), 0);
  assert.equal(budgetOfferPrice({ ...offer, finalPrice: null }), 12);
  assert.equal(budgetOfferLabel({ ...offer, doesNotSupply: true }, "kg"), "Não fornece");
  assert.equal(budgetOfferPrice({ ...offer, isAvailable: false }), null);
  assert.equal(budgetOfferLabel({ ...offer, finalPrice: null, quotedPrice: null }, "kg"), "Sem preço informado");
});

test("documento omite registro interno, recolhe produtos e escapa conteúdo e observações", () => {
  const item = { productName: '<script>alert("x")</script>', requestedQuantity: 3, purchaseUnit: "cx", pricingUnit: "kg", offers: [{ supplierName: "A & B", notes: "Entrega <amanhã> & frete incluso", quotedPrice: 12, finalPrice: 10, doesNotSupply: false, isAvailable: true }] };
  const html = renderRoundBudgetHtml({ companyName: "Empresa", round: { title: "Orçamento", budgetDate: "2026-11-30", completedAt: "2026-12-02T15:00:00Z", notes: "<img src=x onerror=alert(1)>" }, items: [item], groups: [{ name: "Grupo", items: [item] }], suppliers: [{}] });
  assert.match(html, /30\/11\/2026/);
  assert.doesNotMatch(html, /02\/12\/2026|2026-12-02|Registrado em/);
  assert.match(html, /<details data-budget-product>/);
  assert.doesNotMatch(html, /<details[^>]*\bopen\b/);
  assert.match(html, /Entrega &lt;amanhã&gt; &amp; frete incluso/);
  assert.match(html, /beforeprint/);
  assert.match(html, /afterprint/);
  assert.match(html, /3 cx/);
  assert.match(html, /10,00.*kg/);
  assert.match(html, /A &amp; B/);
  assert.doesNotMatch(html, /<script>alert|<img|30,00|adjudicado|Comprado de/);
});


test("observações de orçamento antigo são associadas ao produto e fornecedor sem mudar preços", async () => {
  const filters = [];
  const response = { notes: "Frete incluso", supplier_quotation_items: { quotation_item_id: "item-a", round_suppliers: { supplier_id: "supplier-a" } } };
  const query = { select() { return query; }, eq(...args) { filters.push(args); return query; }, then(resolve, reject) { return Promise.resolve({ data: [response], error: null }).then(resolve, reject); } };
  const { enrich } = loadSource("src/features/rounds/report.ts", {
    react: { cache: (fn) => fn },
    "@/features/rounds/alocacao": {},
    "@/lib/auth/dal": {},
    "@/lib/supabase/server": { createServerSupabaseClient: async () => ({ from: () => query }) },
  }, "\nmodule.exports.enrich = withBudgetNotes;");
  const item = { id: "item-a", offers: [{ supplierId: "supplier-a", finalPrice: 10 }, { supplierId: "supplier-b", finalPrice: 15 }] };
  const report = { round: { id: "round-a", budgetDate: "2026-11-30", completedAt: "2026-12-02T15:00:00Z" }, items: [item], groups: [{ items: [item] }] };
  const result = await enrich(report, "company-a");
  assert.equal(result.items[0].offers[0].notes, "Frete incluso");
  assert.equal(result.items[0].offers[1].notes, null);
  assert.equal(result.items[0].offers[0].finalPrice, 10);
  assert.equal(result.groups[0].items[0].offers[0].notes, "Frete incluso");
  assert.equal(report.items[0].offers[0].notes, undefined);
  assert.equal(result.round.completedAt, report.round.completedAt);
  assert.equal(filters[0].join(":"), "company_id:company-a");
  assert.equal(filters[1].join(":"), "supplier_quotation_items.round_suppliers.purchase_round_id:round-a");
});
