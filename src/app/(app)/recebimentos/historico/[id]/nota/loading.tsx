import { Skeleton } from "@/components/ui/skeleton";

/**
 * Casca da nota: a folha, não uma tabela.
 *
 * Sem este arquivo a rota herdava o esqueleto de `(app)/loading.tsx` — cabeçalho
 * e lista — e quem abria a nota via por um instante o desenho de uma tabela que
 * nunca vem. A folha tem largura de A4 e fundo branco, como o documento.
 *
 * `print:hidden` na raiz: imprimir enquanto carrega sairia como uma página de
 * retângulos cinza.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Carregando a nota"
      className="w-full print:hidden"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <Skeleton className="h-7 w-56" />
        <Skeleton className="h-8 w-24" />
      </div>

      <article className="mx-auto w-full max-w-[210mm] rounded-lg bg-white p-6 shadow-xs">
        {/* Emitente e destinatário, lado a lado no topo da nota. */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row">
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-3 w-5/12" />
          </div>
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>

        <div className="my-6 h-px w-full bg-neutral-200" />

        {/* Os itens da nota. */}
        <div className="space-y-2.5">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="flex items-center gap-3">
              <Skeleton className="h-3.5 flex-1" />
              <Skeleton className="h-3.5 w-16" />
              <Skeleton className="h-3.5 w-20" />
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Skeleton className="h-5 w-32" />
        </div>
      </article>
    </div>
  );
}
