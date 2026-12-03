import { ChevronDown } from "lucide-react";

import type { RoundReport } from "@/features/rounds/report";
import { formatBudgetDate } from "@/features/rounds/budget";
import { budgetCoverage, budgetOfferLabel, budgetQuantity } from "@/features/rounds/budget-document";

export function RoundBudgetContent({ report }: { report: RoundReport }) {
  return (
    <article className="space-y-6" data-slot="round-budget">
      <section className="border-border bg-surface-sunken grid gap-4 rounded-xl border p-4 text-sm sm:grid-cols-2 print:bg-white">
        <div><p className="text-fg-subtle">Data de referência do orçamento</p><p className="text-fg mt-1 font-semibold">{report.round.budgetDate ? formatBudgetDate(report.round.budgetDate) : "Não informada"}</p></div>
        <div><p className="text-fg-subtle">Cobertura de preços</p><p className="text-fg mt-1 font-medium">{budgetCoverage(report)} de {report.items.length} produtos · {report.suppliers.length} fornecedores</p></div>
        {report.round.notes ? <p className="border-border whitespace-pre-wrap border-t pt-3 sm:col-span-2">{report.round.notes}</p> : null}
      </section>
      <p className="text-fg-muted text-sm">Preços registrados para planejamento, sem geração de pedido. Confirme a disponibilidade e os valores com os fornecedores antes da compra.</p>
      <p className="text-fg-subtle text-xs print:hidden">Clique no produto para consultar os fornecedores, preços e observações.</p>
      {report.groups.map((group) => (
        <section key={group.name} className="space-y-3">
          <h2 className="text-fg border-border border-b pb-2 text-base font-semibold">{group.name}</h2>
          {group.items.map((item) => (
            <details key={item.id} data-budget-product className="group border-border bg-surface break-inside-avoid overflow-hidden rounded-xl border">
              <summary className="focus-visible:ring-ring flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-inset [&::-webkit-details-marker]:hidden">
                <ChevronDown className="text-fg-subtle size-4 shrink-0 transition-transform group-open:rotate-180 print:hidden" aria-hidden />
                <span className="min-w-0 flex-1"><span className="text-fg block font-semibold">{item.productName}</span><span className="text-fg-muted mt-0.5 block text-xs">{budgetQuantity.format(item.requestedQuantity)} {item.purchaseUnit} previstos · {item.offers.length} fornecedores</span></span>
              </summary>
              <div className="border-border border-t px-4 py-1 sm:pl-11">
                <dl className="divide-border divide-y text-sm">
                  {item.offers.map((offer) => (
                    <div key={offer.supplierId} className="py-3">
                      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1"><dt className="text-fg-muted">{offer.supplierName}</dt><dd className="text-fg font-semibold tabular-nums">{budgetOfferLabel(offer, item.pricingUnit)}</dd></div>
                      {offer.notes?.trim() ? <dd className="text-fg-muted mt-2 whitespace-pre-wrap break-words text-xs"><span className="font-medium">Obs.: </span>{offer.notes}</dd> : null}
                    </div>
                  ))}
                </dl>
                {item.offers.length === 0 ? <p className="text-fg-subtle py-3 text-sm">Nenhum fornecedor participante.</p> : null}
              </div>
            </details>
          ))}
        </section>
      ))}
      {report.items.length === 0 ? <p className="text-fg-muted text-sm">Nenhum produto neste orçamento.</p> : null}
      <p className="text-fg-subtle text-xs">Valores unitários por unidade de cotação. Quantidades de compra e de cotação podem usar unidades diferentes.</p>
    </article>
  );
}
