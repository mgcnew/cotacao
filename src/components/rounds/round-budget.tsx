import type { RoundReport } from "@/features/rounds/report";
import { formatBudgetDate } from "@/features/rounds/budget";
import { budgetCoverage, budgetOfferLabel, budgetQuantity, budgetRegisteredAt } from "@/features/rounds/budget-document";

export function RoundBudgetContent({ report }: { report: RoundReport }) {
  return (
    <article className="space-y-6" data-slot="round-budget">
      <section className="border-border bg-surface-sunken grid gap-4 rounded-xl border p-4 text-sm sm:grid-cols-3 print:bg-white">
        <div><p className="text-fg-subtle">Data de referência do orçamento</p><p className="text-fg mt-1 font-semibold">{report.round.budgetDate ? formatBudgetDate(report.round.budgetDate) : "Não informada"}</p></div>
        <div><p className="text-fg-subtle">Registrado em</p><p className="text-fg mt-1 font-medium">{budgetRegisteredAt(report)}</p></div>
        <div><p className="text-fg-subtle">Cobertura de preços</p><p className="text-fg mt-1 font-medium">{budgetCoverage(report)} de {report.items.length} produtos · {report.suppliers.length} fornecedores</p></div>
        {report.round.notes ? <p className="border-border whitespace-pre-wrap border-t pt-3 sm:col-span-3">{report.round.notes}</p> : null}
      </section>
      <p className="text-fg-muted text-sm">Preços registrados para planejamento, sem geração de pedido. Confirme a disponibilidade e os valores com os fornecedores antes da compra.</p>
      {report.groups.map((group) => (
        <section key={group.name} className="space-y-3">
          <h2 className="text-fg border-border border-b pb-2 text-base font-semibold">{group.name}</h2>
          {group.items.map((item) => (
            <section key={item.id} className="border-border bg-surface break-inside-avoid rounded-xl border p-4">
              <h3 className="text-fg font-semibold">{item.productName}</h3>
              <p className="text-fg-muted mt-1 text-sm">Quantidade prevista: {budgetQuantity.format(item.requestedQuantity)} {item.purchaseUnit}</p>
              <dl className="mt-3 divide-y divide-border text-sm">
                {item.offers.map((offer) => <div key={offer.supplierId} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2"><dt className="text-fg-muted">{offer.supplierName}</dt><dd className="text-fg font-medium tabular-nums">{budgetOfferLabel(offer, item.pricingUnit)}</dd></div>)}
              </dl>
              {item.offers.length === 0 ? <p className="text-fg-subtle mt-3 text-sm">Nenhum fornecedor participante.</p> : null}
            </section>
          ))}
        </section>
      ))}
      {report.items.length === 0 ? <p className="text-fg-muted text-sm">Nenhum produto neste orçamento.</p> : null}
      <p className="text-fg-subtle text-xs">Valores unitários por unidade de cotação. Quantidades de compra e de cotação podem usar unidades diferentes.</p>
    </article>
  );
}
