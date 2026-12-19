import type { Metadata } from "next";
import Resultados from "./Resultados";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Imóveis | ${site.nome}`,
};

export default async function PaginaImoveis({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const filtros: Record<string, string> = {};
  for (const [k, v] of Object.entries(sp)) if (typeof v === "string") filtros[k] = v;
  return <Resultados filtros={filtros} />;
}
