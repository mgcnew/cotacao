import "server-only";

import type { RoundReport } from "@/features/rounds/report";
import { formatBudgetDate } from "@/features/rounds/budget";
import { budgetCoverage, budgetOfferLabel, budgetQuantity } from "@/features/rounds/budget-document";

function escapeHtml(value: string | number) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

/** Documento autocontido, seguindo o download HTML e impressão PDF do relatório. */
export function renderRoundBudgetHtml(report: RoundReport) {
  const e = escapeHtml;
  const groups = report.groups.map((group) => `<section><h2>${e(group.name)}</h2>${group.items.map((item) => `<details data-budget-product><summary><span class="chevron" aria-hidden="true">⌄</span><span><strong>${e(item.productName)}</strong><small>${e(budgetQuantity.format(item.requestedQuantity))} ${e(item.purchaseUnit)} previstos · ${item.offers.length} fornecedores</small></span></summary><div class="offers">${item.offers.map((offer) => `<div class="offer"><div class="offer-line"><span>${e(offer.supplierName)}</span><strong>${e(budgetOfferLabel(offer, item.pricingUnit))}</strong></div>${offer.notes?.trim() ? `<p class="note"><b>Obs.:</b> ${e(offer.notes)}</p>` : ""}</div>`).join("") || '<p class="muted">Nenhum fornecedor participante.</p>'}</div></details>`).join("")}</section>`).join("");
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Orçamento — ${e(report.round.title)}</title><style>
    :root{color-scheme:light}*{box-sizing:border-box}body{margin:0;background:#f5f5f4;color:#1c1917;font:14px/1.55 system-ui,sans-serif}main{max-width:960px;margin:32px auto;padding:32px;background:white;border:1px solid #e7e5e4;border-radius:16px}header{border-bottom:2px solid #292524;padding-bottom:20px}header p{margin:4px 0;color:#57534e}.label{text-transform:uppercase;letter-spacing:.14em;font-size:12px;font-weight:700}h1{font-size:28px;margin:8px 0}h2{font-size:19px;margin-top:28px;border-bottom:1px solid #d6d3d1;padding-bottom:8px}h3{margin:0;font-size:16px}.meta{display:flex;flex-wrap:wrap;gap:20px;margin:20px 0;padding:16px;background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px}.meta div{flex:1;min-width:180px}.meta span{display:block;color:#57534e;font-size:12px}details{break-inside:avoid;border:1px solid #e7e5e4;border-radius:10px;margin:10px 0}summary{display:flex;align-items:center;gap:12px;cursor:pointer;list-style:none;padding:16px}summary::-webkit-details-marker{display:none}summary:focus-visible{outline:2px solid #78716c;outline-offset:-2px}summary small{display:block;color:#78716c;font-size:12px;margin-top:4px}.chevron{color:#78716c;transition:transform .15s}details[open] .chevron{transform:rotate(180deg)}.offers{border-top:1px solid #e7e5e4;padding:0 16px 0 44px}.offer{padding:13px 0;border-bottom:1px solid #e7e5e4}.offer:last-child{border-bottom:0}.offer-line{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 20px}.offer-line strong{font-variant-numeric:tabular-nums}.offer .note{color:#57534e;font-size:12px;margin:7px 0 0;overflow-wrap:anywhere}table{border-collapse:collapse;width:100%;font-size:13px}th,td{text-align:left;padding:9px 4px;border-bottom:1px solid #e7e5e4;overflow-wrap:anywhere}th{color:#57534e}th:last-child,td:last-child{text-align:right;font-variant-numeric:tabular-nums}.note{white-space:pre-wrap}.muted,footer{color:#57534e}footer{margin-top:28px;padding-top:14px;border-top:1px solid #e7e5e4;font-size:12px}@media(max-width:600px){main{margin:0;padding:18px;border:0;border-radius:0}h1{font-size:23px}summary{padding:14px}.offers{padding:0 14px}}@page{size:A4;margin:14mm}@media print{body{background:white}main{max-width:none;border:0;margin:0;padding:0}.meta{background:white}thead{display:table-header-group}h2{break-after:avoid}.screen-hint,.chevron{display:none}.offers{padding-left:16px}}
    </style></head><body><main><header><p class="label">Orçamento</p><p>${e(report.companyName)}</p><h1>${e(report.round.title)}</h1></header><div class="meta"><div><span>Data de referência do orçamento</span><strong>${report.round.budgetDate ? e(formatBudgetDate(report.round.budgetDate)) : "Não informada"}</strong></div><div><span>Cobertura de preços</span><strong>${budgetCoverage(report)} de ${report.items.length} produtos · ${report.suppliers.length} fornecedores</strong></div></div>${report.round.notes ? `<p class="note">${e(report.round.notes)}</p>` : ""}<p class="muted">Preços registrados para planejamento, sem geração de pedido. Confirme a disponibilidade e os valores com os fornecedores antes da compra.</p><p class="muted screen-hint">Clique no produto para consultar os fornecedores, preços e observações.</p>${groups || "<p>Nenhum produto neste orçamento.</p>"}<footer>Valores unitários por unidade de cotação. Quantidades de compra e de cotação podem usar unidades diferentes.</footer></main><script>
    let collapsedProducts = [];
    window.addEventListener('beforeprint', () => {
      collapsedProducts = Array.from(document.querySelectorAll('details[data-budget-product]:not([open])'));
      collapsedProducts.forEach((product) => { product.open = true; });
    });
    window.addEventListener('afterprint', () => {
      collapsedProducts.forEach((product) => { product.open = false; });
      collapsedProducts = [];
    });
    </script></body></html>`;
}
