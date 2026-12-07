import {
  PageHeaderSkeleton,
  PageSkeleton,
} from "@/components/layout/page-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

/** Uma seção da rotina: título, legenda e o conteúdo. */
function SecaoSkeleton({ linhas = 4 }: { linhas?: number }) {
  return (
    <section className="border-border bg-surface rounded-xl border p-4">
      <Skeleton className="h-5 w-48" />
      <Skeleton className="mt-2 h-3.5 w-full max-w-xl" />
      <div className="mt-4 space-y-2.5">
        {Array.from({ length: linhas }, (_, index) => (
          <Skeleton key={index} className="h-4 w-full" />
        ))}
      </div>
    </section>
  );
}

/**
 * Casca da rotina de pesquisa: coletas previstas, evolução, produtos e
 * fornecedores — quatro seções em cartão, que é o formato da tela.
 *
 * Esta é a página mais cara da área (a evolução lê todas as coletas do
 * período), e era justamente a que não tinha casca própria: herdava a tabela
 * de `(app)/loading.tsx`.
 */
export default function Loading() {
  return (
    <PageSkeleton>
      <PageHeaderSkeleton />
      <div className="space-y-5">
        <SecaoSkeleton linhas={2} />
        <SecaoSkeleton linhas={6} />
        <SecaoSkeleton linhas={4} />
        <SecaoSkeleton linhas={3} />
      </div>
    </PageSkeleton>
  );
}
