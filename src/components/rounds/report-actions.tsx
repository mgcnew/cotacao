"use client";

import { useEffect } from "react";
import { Printer } from "lucide-react";

import { Button } from "@/components/ui/button";

export function PrintReportButton() {
  useEffect(() => {
    let collapsed: HTMLDetailsElement[] = [];
    const beforePrint = () => {
      collapsed = Array.from(document.querySelectorAll<HTMLDetailsElement>("details[data-budget-product]:not([open])"));
      collapsed.forEach((product) => { product.open = true; });
    };
    const afterPrint = () => {
      collapsed.forEach((product) => { product.open = false; });
      collapsed = [];
    };
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
      afterPrint();
    };
  }, []);
  return (
    <Button type="button" size="sm" variant="outline" onClick={() => window.print()}>
      <Printer className="size-3.5" aria-hidden /> Imprimir ou salvar PDF
    </Button>
  );
}
