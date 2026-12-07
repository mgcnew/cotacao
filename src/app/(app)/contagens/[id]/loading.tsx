import {
  PageHeaderSkeleton,
  PageSkeleton,
} from "@/components/layout/page-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Casca da contagem aberta: cabeçalho, busca e as linhas dos itens.
 *
 * A lista da contagem não é tabela — são linhas altas de toque, com nome à
 * esquerda e quantidade à direita. Herdando o esqueleto de `(app)/loading.tsx`
 * aparecia uma tabela de cinco colunas que não existe nesta tela.
 */
export default function Loading() {
  return (
    <PageSkeleton>
      <PageHeaderSkeleton />
      <Skeleton className="mb-4 h-11 w-full rounded-lg" />

      <div className="border-border bg-surface overflow-hidden rounded-xl border">
        {Array.from({ length: 7 }, (_, index) => (
          <div
            key={index}
            className="border-border flex min-h-16 items-center gap-3 border-b px-4 py-2.5 last:border-b-0"
          >
            <div className="min-w-0 flex-1 space-y-1.5">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="h-6 w-16 shrink-0" />
          </div>
        ))}
      </div>
    </PageSkeleton>
  );
}
