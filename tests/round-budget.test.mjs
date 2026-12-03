import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
function loadSource(path) {
  const source = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const loadedModule = { exports: {} };
  const localRequire = (name) => name === "server-only" ? {} : name.startsWith("@/")
    ? loadSource(`src/${name.slice(2)}.ts`)
    : require(name);
  vm.runInNewContext(outputText, { module: loadedModule, exports: loadedModule.exports, require: localRequire, Intl, Date });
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

test("documento separa referência e registro, escapa conteúdo e não inventa totais entre unidades", () => {
  const item = { productName: '<script>alert("x")</script>', requestedQuantity: 3, purchaseUnit: "cx", pricingUnit: "kg", offers: [{ supplierName: "A & B", quotedPrice: 12, finalPrice: 10, doesNotSupply: false, isAvailable: true }] };
  const html = renderRoundBudgetHtml({ companyName: "Empresa", round: { title: "Orçamento", budgetDate: "2026-11-30", completedAt: "2026-12-02T15:00:00Z", notes: "<img src=x onerror=alert(1)>" }, items: [item], groups: [{ name: "Grupo", items: [item] }], suppliers: [{}] });
  assert.match(html, /30\/11\/2026/);
  assert.match(html, /02\/12\/2026/);
  assert.match(html, /3 cx/);
  assert.match(html, /10,00.*kg/);
  assert.match(html, /A &amp; B/);
  assert.doesNotMatch(html, /<script>|<img|30,00|adjudicado|Comprado de/);
});
