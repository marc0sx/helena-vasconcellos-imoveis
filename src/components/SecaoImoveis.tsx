import Carrossel from "./Carrossel";
import CardImovel from "./CardImovel";
import type { Imovel } from "@/data/imoveis";

export default function SecaoImoveis({ titulo, imoveis, larga = false }: { titulo: string; imoveis: Imovel[]; larga?: boolean }) {
  if (imoveis.length === 0) return null;
  return (
    <section className={`mx-auto px-4 pt-14 sm:px-6 ${larga ? "max-w-7xl" : "max-w-6xl"}`}>
      <h2 className="mb-4 text-[22px] font-normal tracking-tight text-ink sm:text-2xl">{titulo}</h2>
      <Carrossel rotulo={titulo}>
        {imoveis.map((i) => (
          <CardImovel key={i.codigo} imovel={i} className="w-[260px] shrink-0 snap-start sm:w-[calc((100%-2*1.25rem)/3)] lg:w-[calc((100%-3*1.25rem)/4)]" />
        ))}
      </Carrossel>
    </section>
  );
}
