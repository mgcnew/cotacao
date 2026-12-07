import {
  PageHeaderSkeleton,
  PageSkeleton,
} from "@/components/layout/page-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Casca das rotinas de pesquisa: cartões, não tabela.
 *
 * Cada rotina é uma faixa com nome, dias da semana e o botão de abrir — o
 * esqueleto de tabela que vinha de `(app)/loading.tsx` não parecia com isto.
 */
export default function Loading() {
  return (
    <PageSkeleton>
      <PageHeaderSkeleton />
      <div className="space-y-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="border-border bg-surface flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4"
          >
            <div className="space-y-2">
              <Skeleton className="h-5 w-44" />
              <Skeleton className="h-3.5 w-64" />
            </div>
            <Skeleton className="h-9 w-48" />
          </div>
        ))}
      </div>
    </PageSkeleton>
  );
}
