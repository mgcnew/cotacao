import type { RoundReport, RoundReportOffer } from "@/features/rounds/report";

export const budgetMoney = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const budgetQuantity = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 3 });
const dateTime = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short",
});

export function budgetRegisteredAt(report: RoundReport) {
  return report.round.completedAt ? dateTime.format(new Date(report.round.completedAt)) : "Não registrado";
}

export function budgetOfferPrice(offer: RoundReportOffer) {
  if (offer.doesNotSupply || offer.isAvailable === false) return null;
  return offer.finalPrice ?? offer.quotedPrice;
}

export function budgetOfferLabel(offer: RoundReportOffer, pricingUnit: string) {
  const price = budgetOfferPrice(offer);
  if (offer.doesNotSupply) return "Não fornece";
  if (offer.isAvailable === false) return "Indisponível";
  return price === null ? "Sem preço informado" : `${budgetMoney.format(price)} / ${pricingUnit}`;
}

export function budgetCoverage(report: RoundReport) {
  return report.items.filter((item) => item.offers.some((offer) => budgetOfferPrice(offer) !== null)).length;
}
