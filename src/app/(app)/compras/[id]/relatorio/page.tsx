import { RoundBudgetContent } from "@/components/rounds/round-budget";
import { ArrowLeft, FileDown } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/page-header";
import { PrintReportButton } from "@/components/rounds/report-actions";
import { RoundReportContent } from "@/components/rounds/round-report";
import { RoundReportSimpleContent } from "@/components/rounds/round-report-simple";
import { ReportViewToggle } from "@/components/rounds/report-view-toggle";
import { Button } from "@/components/ui/button";
import { getRoundReport } from "@/features/rounds/report";

export default async function QuotationReportPage({
  params,
  searchParams,
}: PageProps<"/compras/[id]/relatorio">) {
  const { id } = await params;
  const { tipo } = await searchParams;
  const simple = tipo === "simples";
  const report = await getRoundReport(id);
  if (!report) notFound();
  const isBudget = Boolean(report.round.budgetDate);

  return (
    <div className="w-full print:bg-white print:text-black">
      <div className="print:hidden">
        <PageHeader
          title={isBudget ? "Orçamento" : "Relatório da cotação"}
          description={`${report.companyName} · ${report.round.title}`}
          action={
            <>
              {!isBudget ? <ReportViewToggle roundId={id} simple={simple} /> : null}
              <Button asChild size="sm" variant="ghost">
                <Link href={`/compras/${id}/alocacao`}>
                  <ArrowLeft className="size-3.5" aria-hidden /> Voltar
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <a
                  href={`/compras/${id}/relatorio/download${simple && !isBudget ? "?tipo=simples" : ""}`}
                >
                  <FileDown className="size-3.5" aria-hidden /> {isBudget ? "Baixar orçamento" : "Baixar HTML"}
                </a>
              </Button>
              <PrintReportButton />
            </>
          }
        />
      </div>

      <header className="border-border mb-6 hidden border-b pb-4 print:block">
        <p className="text-sm">{report.companyName}</p>
        <h1 className="text-2xl font-bold">{report.round.title}</h1>
        <p className="text-sm">
          {isBudget ? "Orçamento" : simple ? "Relatório simples" : "Relatório de conclusão da cotação"}
        </p>
      </header>

      {isBudget ? (
        <RoundBudgetContent report={report} />
      ) : simple ? (
        <RoundReportSimpleContent report={report} />
      ) : (
        <RoundReportContent report={report} />
      )}
    </div>
  );
}
