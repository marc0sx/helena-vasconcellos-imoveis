"use client";

import Image from "next/image";
import { otimizavel } from "@/lib/drive";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Images, MapPinned, PlayCircle, X } from "lucide-react";

const gradeMosaico: Record<number, string> = {
  0: "grid-cols-1",
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-4 grid-rows-2",
  4: "grid-cols-4 grid-rows-2",
  5: "grid-cols-4 grid-rows-2",
};

function pecaMosaico(total: number, i: number) {
  if (total <= 2) return "";
  if (i === 0) return "col-span-2 row-span-2";
  if (total === 3 || (total === 4 && i === 1)) return "col-span-2";
  return "";
}

export default function Galeria({ fotos, nome, linkMapa, temVideo = false }: { fotos: string[]; nome: string; linkMapa: string; temVideo?: boolean }) {
  const [aberta, setAberta] = useState<number | null>(null);
  const [atualMobile, setAtualMobile] = useState(0);
  const trilho = useRef<HTMLDivElement>(null);

  const abrir = (i: number) => setAberta(i);
  const fechar = useCallback(() => setAberta(null), []);
  const mover = useCallback((d: number) => setAberta((a) => (a == null ? a : (a + d + fotos.length) % fotos.length)), [fotos.length]);

  useEffect(() => {
    if (aberta == null) return;
    document.body.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tecla);
    };
  }, [aberta, fechar, mover]);

  const botao = "flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm transition hover:border-brand hover:text-brand";

  return (
    <div className="mx-auto max-w-7xl sm:px-6 sm:pt-4">
      {/* Celular: fotos deslizando */}
      <div className="relative sm:hidden">
        <div
          ref={trilho}
          onScroll={(e) => setAtualMobile(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
        >
          {fotos.map((f, i) => (
            <button key={f + i} type="button" onClick={() => abrir(i)} className="relative aspect-[4/3] w-full shrink-0 snap-center">
              <Image unoptimized={!otimizavel(f)} src={f} alt={`${nome} - foto ${i + 1}`} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </button>
          ))}
        </div>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
          {atualMobile + 1} de {fotos.length}
        </span>
      </div>

      {/* Computador: mosaico (se adapta a imóveis com menos de 5 fotos) */}
      <div className={`hidden h-[440px] gap-2 overflow-hidden rounded-2xl sm:grid ${gradeMosaico[Math.min(fotos.length, 5)]}`}>
        {fotos.slice(0, 5).map((f, i) => (
          <button
            key={f + i}
            type="button"
            onClick={() => abrir(i)}
            className={`group relative overflow-hidden bg-brand-soft ${pecaMosaico(Math.min(fotos.length, 5), i)}`}
            aria-label={`Ver foto ${i + 1} de ${fotos.length}`}
          >
            <Image unoptimized={!otimizavel(f)} src={f}
              alt={`${nome} - foto ${i + 1}`}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 1280px) 640px, 50vw" : "(min-width: 1280px) 320px, 25vw"}
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            {i === 4 && fotos.length > 5 && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-lg font-semibold text-white">+{fotos.length - 5} fotos</span>
            )}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 px-4 pt-4 sm:px-0">
        <button type="button" onClick={() => abrir(0)} className={`${botao} border-brand text-brand`}>
          <Images className="h-4 w-4" /> {fotos.length} fotos
        </button>
        {temVideo && (
          <a href="#video" className={botao}>
            <PlayCircle className="h-4 w-4" /> Vídeo
          </a>
        )}
        <a href="#localizacao" className={botao}>
          <MapPinned className="h-4 w-4" /> Mapa
        </a>
        <a href={linkMapa} target="_blank" rel="noopener noreferrer" className={botao}>
          <MapPinned className="h-4 w-4" /> Ver no Google Maps
        </a>
      </div>

      {/* Tela cheia */}
      {aberta != null && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-black/95" role="dialog" aria-modal="true" aria-label={`Fotos de ${nome}`}>
          <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
            <span className="text-sm">
              {aberta + 1} de {fotos.length}
            </span>
            <span className="hidden truncate px-4 text-sm font-medium sm:block">{nome}</span>
            <button type="button" onClick={fechar} aria-label="Fechar fotos" className="rounded-full p-2 hover:bg-white/10">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex-1">
            <Image unoptimized={!otimizavel(fotos[aberta])} src={fotos[aberta]} alt={`${nome} - foto ${aberta + 1}`} fill sizes="100vw" className="object-contain" />
            <button
              type="button"
              onClick={() => mover(-1)}
              aria-label="Foto anterior"
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:left-6"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>
            <button
              type="button"
              onClick={() => mover(1)}
              aria-label="Próxima foto"
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-6"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 sm:justify-center">
            {fotos.map((f, i) => (
              <button
                key={f + i}
                type="button"
                onClick={() => setAberta(i)}
                aria-label={`Ir para a foto ${i + 1}`}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md transition ${i === aberta ? "ring-2 ring-gold" : "opacity-50 hover:opacity-90"}`}
              >
                <Image unoptimized={!otimizavel(f)} src={f} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
