import {
  PageHeaderSkeleton,
  PageSkeleton,
} from "@/components/layout/page-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Casca do relatório da coleta: um cartão por produto, com a tabela de ofertas
 * dos fornecedores dentro.
 *
 * `print:hidden`: a tela tem botão de imprimir, e imprimir durante o
 * carregamento sairia como uma folha de retângulos cinza.
 */
export default function Loading() {
  return (
    <PageSkeleton className="print:hidden">
      <PageHeaderSkeleton />
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, card) => (
          <section
            key={card}
            className="border-border bg-surface rounded-xl border p-4"
          >
            <Skeleton className="h-5 w-56" />
            <Skeleton className="mt-2 h-3.5 w-72" />
            <div className="mt-4 space-y-2.5">
              {Array.from({ length: 4 }, (_, linha) => (
                <div key={linha} className="flex items-center gap-3">
                  <Skeleton className="h-3.5 flex-1" />
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-3.5 w-20" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageSkeleton>
  );
}
