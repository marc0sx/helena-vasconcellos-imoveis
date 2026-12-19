"use client";

import Image from "next/image";
import { otimizavel } from "@/lib/drive";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useFavoritos } from "./Favoritos";
import { faixa, formatarPreco, nomeEstagio, type Imovel } from "@/data/imoveis";
import { linkImovel } from "@/data/detalhes";

export default function CardImovel({ imovel, className = "" }: { imovel: Imovel; className?: string }) {
  const { ehFavorito, alternar } = useFavoritos();
  const fav = ehFavorito(imovel.codigo);
  const preco = formatarPreco(imovel);
  const link = linkImovel(imovel);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(15,40,50,0.12)] ${className}`}
    >
      <Link href={link} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] overflow-hidden bg-brand-soft">
        <Image unoptimized={!otimizavel(imovel.imagem)} src={imovel.imagem}
          alt=""
          fill
          sizes="(min-width: 1024px) 280px, 260px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand">
          {imovel.finalidade === "aluguel" ? "Aluguel" : nomeEstagio[imovel.estagio]}
        </span>
      </Link>

      <div className="relative flex flex-1 flex-col">
        <button
          type="button"
          onClick={() => alternar(imovel.codigo)}
          aria-pressed={fav}
          aria-label={fav ? `Remover ${imovel.nome} dos favoritos` : `Adicionar ${imovel.nome} aos favoritos`}
          className="absolute right-2 top-2.5 z-10 rounded-full p-1.5 text-brand transition hover:bg-brand-soft"
        >
          <Heart className={`h-5 w-5 transition ${fav ? "fill-brand" : ""}`} />
        </button>

        <Link href={link} className="flex flex-1 flex-col p-4">
          <h3 className="pr-8 text-[15px] font-semibold leading-snug text-ink">{imovel.nome}</h3>
          <p className="mt-2 text-[13px] text-muted">{imovel.tipo}</p>
          <p className="mt-1 text-[13px] text-muted">
            Área: {faixa(imovel.areaMin, imovel.areaMax, "m²")}
            <span className="mx-2 inline-block h-3 w-px translate-y-0.5 bg-gold" />
            {faixa(imovel.dormitoriosMin, imovel.dormitoriosMax)} {imovel.dormitoriosMax > 1 ? "dorms" : "dorm"}
          </p>
          <p className="mt-3 flex gap-1.5 text-[12.5px] leading-snug text-muted">
            <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
            {imovel.endereco}, {imovel.bairro} - {imovel.cidade}
          </p>
          {preco && <p className="mt-auto pt-3 text-[15px] font-semibold text-brand">{preco}</p>}
        </Link>
      </div>
    </article>
  );
}
