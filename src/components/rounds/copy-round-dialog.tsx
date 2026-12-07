"use client";

import { Copy } from "lucide-react";
import Link from "next/link";
import { useActionState, useState, type ComponentProps } from "react";
import { useFormStatus } from "react-dom";

import { ErrorLine } from "@/components/layout/form-feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  useFormularioSujo,
} from "@/components/ui/dialog";
import { copyRound, type CopyRoundState } from "@/features/rounds/copy-actions";

/**
 * Copiar uma cotação sem sair de onde se está.
 *
 * O título já vem sugerido ("Cópia de ..."), mas é um campo comum: a pessoa
 * ajusta antes de confirmar. Sem avisos, a action abre a cotação nova. Se algo
 * ficou de fora (produto inativo, fornecedor sem contato), o diálogo fica na
 * tela com a lista e o link, para a pessoa saber o que revisar.
 */
export function CopyRoundDialog({
  roundId,
  title,
  notes,
  compacto = false,
}: {
  roundId: string;
  title: string;
  notes: string | null;
  /** Só o ícone, para a linha da lista e o cartão do celular. */
  compacto?: boolean;
}) {
  const [aberto, setAberto] = useState(false);
  const { sujo, marcarSujo, limpar } = useFormularioSujo();

  const sugerido = `Cópia de ${title}`.slice(0, 120);

  return (
    <Dialog
      open={aberto}
      onOpenChange={(proximo) => {
        setAberto(proximo);
        if (!proximo) limpar();
      }}
    >
      <DialogTrigger asChild>
        {compacto ? (
          <Button
            type="button"
            size="icon-xs"
            variant="ghost"
            className="text-fg-subtle shrink-0"
            aria-label={`Copiar ${title}`}
          >
            <Copy className="size-3" aria-hidden />
          </Button>
        ) : (
          <Button type="button" size="sm" variant="outline" className="gap-1.5">
            <Copy className="size-3.5" aria-hidden /> Copiar cotação
          </Button>
        )}
      </DialogTrigger>

      <DialogContent size="sm" impedirFechamentoAcidental={sujo}>
        <DialogHeader>
          <DialogTitle>Copiar cotação</DialogTitle>
          <DialogDescription>
            Cria uma cotação nova em preparação, com os mesmos produtos e
            fornecedores. Respostas, preços e pedidos não vão junto.
          </DialogDescription>
        </DialogHeader>

        {/* O estado da action mora no corpo, que só existe com o diálogo
            aberto: fechar e reabrir devolve o formulário em branco, em vez do
            aviso da cópia anterior. */}
        <CorpoDaCopia
          roundId={roundId}
          sugerido={sugerido}
          notes={notes}
          marcarSujo={marcarSujo}
        />
      </DialogContent>
    </Dialog>
  );
}

function CorpoDaCopia({
  roundId,
  sugerido,
  notes,
  marcarSujo,
}: {
  roundId: string;
  sugerido: string;
  notes: string | null;
  marcarSujo: ComponentProps<"form">["onChange"];
}) {
  const [state, formAction] = useActionState<CopyRoundState, FormData>(
    copyRound,
    { error: null },
  );
  const concluiuComAvisos = Boolean(state.roundId && state.omitidos?.length);

  return (
    <>
        {concluiuComAvisos ? (
          <>
            <DialogBody className="flex flex-col gap-3">
              <p className="text-fg text-sm font-medium">
                A cópia foi criada, mas alguns itens ficaram de fora:
              </p>
              <ul className="text-fg-muted list-disc pl-5 text-sm">
                {state.omitidos!.map((linha) => (
                  <li key={linha}>{linha}</li>
                ))}
              </ul>
            </DialogBody>
            <DialogFooter>
              <Button asChild size="sm">
                <Link href={`/compras/${state.roundId}`}>Abrir cotação nova</Link>
              </Button>
              <DialogClose asChild>
                <Button type="button" size="sm" variant="ghost">
                  Ficar aqui
                </Button>
              </DialogClose>
            </DialogFooter>
          </>
        ) : (
          <form action={formAction} onChange={marcarSujo} className="contents">
            <input type="hidden" name="roundId" value={roundId} />
            <DialogBody className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={`copia-titulo-${roundId}`}
                  className="text-fg text-sm font-medium"
                >
                  Título da cópia
                </label>
                <Input
                  id={`copia-titulo-${roundId}`}
                  name="title"
                  required
                  autoFocus
                  maxLength={120}
                  defaultValue={sugerido}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={`copia-obs-${roundId}`}
                  className="text-fg text-sm font-medium"
                >
                  Observações <span className="text-fg-subtle">(opcional)</span>
                </label>
                <Input
                  id={`copia-obs-${roundId}`}
                  name="notes"
                  maxLength={500}
                  defaultValue={notes ?? ""}
                />
              </div>
              <ErrorLine error={state.error} />
              {state.roundId && state.error ? (
                <div>
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/compras/${state.roundId}`}>
                      Abrir cotação criada
                    </Link>
                  </Button>
                </div>
              ) : null}
            </DialogBody>
            <DialogFooter>
              <SubmitCopiar />
              <DialogClose asChild>
                <Button type="button" size="sm" variant="ghost">
                  Cancelar
                </Button>
              </DialogClose>
            </DialogFooter>
          </form>
        )}
    </>
  );
}

function SubmitCopiar() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="sm" disabled={pending}>
      {pending ? "Copiando…" : "Criar cópia"}
    </Button>
  );
}
