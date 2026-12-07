import * as React from "react";

import { cn } from "@/lib/utils";

function Table({
  className,
  containerClassName,
  containerProps,
  containerKey,
  ...props
}: React.ComponentProps<"table"> & {
  containerClassName?: string;
  /** O contêiner é quem rola quando a tabela está presa à viewport, então é
   * nele que moram `role`, `aria-label` e `tabIndex`. */
  containerProps?: Omit<React.ComponentProps<"div">, "className" | "key">;
  /**
   * Remonta o contêiner — é como a rolagem volta ao topo ao trocar de página.
   *
   * Prop própria, e não `key` dentro de `containerProps`: `key` não é uma prop
   * comum, e espalhada em JSX o React a ignora com um aviso no console. A
   * remontagem simplesmente não acontecia.
   */
  containerKey?: React.Key;
}) {
  return (
    <div
      key={containerKey}
      data-slot="table-container"
      className={cn("relative w-full overflow-x-auto", containerClassName)}
      {...containerProps}
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  );
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className,
      )}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-surface-muted/60 has-aria-expanded:bg-surface-muted/60 data-[state=selected]:bg-primary-soft",
        className,
      )}
      {...props}
    />
  );
}

/**
 * `scope="col"` por padrão: sem ele, o leitor de tela lê as células soltas, sem
 * dizer de que coluna são. Vem antes de `...props` para que uma tabela com
 * cabeçalho de linha possa passar `scope="row"` e vencer o padrão.
 */
function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      scope="col"
      className={cn(
        "h-9 px-3 text-left align-middle text-xs font-semibold whitespace-nowrap text-fg-muted [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-3 py-2.5 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  );
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
