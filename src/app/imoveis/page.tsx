import type { Metadata } from "next";
import { Suspense } from "react";
import Resultados from "./Resultados";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Imóveis | ${site.nome}`,
};

// Os filtros são lidos no navegador (useSearchParams) para a página funcionar
// também como site estático, sem servidor (ex.: GitHub Pages).
export default function PaginaImoveis() {
  return (
    <Suspense fallback={<section className="min-h-[60vh]" />}>
      <Resultados />
    </Suspense>
  );
}
