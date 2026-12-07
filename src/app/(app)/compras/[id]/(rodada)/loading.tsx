import { EsqueletoDaAba } from "@/components/rounds/round-view-skeletons";

/**
 * Esqueleto do miolo da rodada. Cabeçalho e abas vêm do `layout.tsx`, que não
 * espera por isto — só o corpo mostra que está carregando.
 *
 * É o MESMO esqueleto da aba Respostas, que é onde a rodada abre. Antes aqui
 * havia três seções de tabela: ao abrir, apareciam dois desenhos diferentes em
 * sequência (este e o do `<Suspense>` da página), e nenhum deles parecido com
 * o conteúdo que vinha depois.
 */
export default function Loading() {
  return <EsqueletoDaAba view="responses" />;
}
