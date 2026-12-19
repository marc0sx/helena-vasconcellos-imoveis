"use client";

import Carrossel from "./Carrossel";
import CardImovel from "./CardImovel";
import { useDados } from "./Dados";
import type { Imovel, Secao } from "@/data/imoveis";

type Props = {
  titulo: string;
  secao?: Secao; // busca os imóveis publicados desta seção
  imoveis?: Imovel[]; // ou recebe a lista pronta
  larga?: boolean;
};

export default function SecaoImoveis({ titulo, secao, imoveis, larga = false }: Props) {
  const { imoveisPublicos } = useDados();
  const lista = imoveis ?? imoveisPublicos.filter((i) => i.secao === secao);
  if (lista.length === 0) return null;
  return (
    <section className={`mx-auto px-4 pt-14 sm:px-6 ${larga ? "max-w-7xl" : "max-w-6xl"}`}>
      <h2 className="mb-4 text-[22px] font-normal tracking-tight text-ink sm:text-2xl">{titulo}</h2>
      <Carrossel rotulo={titulo}>
        {lista.map((i) => (
          <CardImovel key={i.codigo} imovel={i} className="w-[260px] shrink-0 snap-start sm:w-[calc((100%-2*1.25rem)/3)] lg:w-[calc((100%-3*1.25rem)/4)]" />
        ))}
      </Carrossel>
    </section>
  );
}
