"use client";

import Image from "next/image";
import { otimizavel } from "@/lib/drive";
import { useEffect, useState } from "react";
import { useDados } from "./Dados";

// As fotos do banner são escolhidas no painel (/admin/banner).
// As fotos iniciais ficam em src/data/demo.ts (bannerInicial).
const TEMPO_POR_FOTO = 6000; // em milissegundos
// Cada foto aproxima a partir de um ponto diferente, para o movimento não ficar repetitivo
const origens = ["center", "right bottom", "left center", "center top", "right center"];

export default function HeroFotos() {
  const { banner: fotos } = useDados();
  const [atual, setAtual] = useState(0);
  const [anterior, setAnterior] = useState<number | null>(null);
  const [pausado, setPausado] = useState(false);

  // Pausa só com o mouse em cima (no celular o toque não deve travar o carrossel)
  const pausaNoMouse = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setPausado(true),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setPausado(false),
  };

  function irPara(i: number) {
    if (i === atual) return;
    setAnterior(atual);
    setAtual(i);
  }

  useEffect(() => {
    if (atual >= fotos.length) setAtual(0);
  }, [atual, fotos.length]);

  useEffect(() => {
    // Quem pediu ao sistema para reduzir animações vê as fotos paradas
    if (pausado || fotos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      setAnterior(atual);
      setAtual((atual + 1) % fotos.length);
    }, TEMPO_POR_FOTO);
    return () => clearTimeout(t);
  }, [atual, pausado, fotos.length]);

  return (
    <>
    <div className="absolute inset-y-0 right-0 isolate w-full overflow-hidden md:w-[56%]" {...pausaNoMouse}>
      {fotos.map((f, i) => {
        const visivel = i === atual;
        // a foto que está saindo continua aproximando enquanto some, sem "pulo"
        const animando = i === atual || i === anterior;
        return (
          <div
            key={f.src + i}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${visivel ? "z-[1] opacity-100" : "z-0 opacity-0"}`}
            aria-hidden={!visivel}
          >
            <Image unoptimized={!otimizavel(f.src)} src={f.src}
              alt={f.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 768px) 56vw, 100vw"
              className={`object-cover ${animando ? "motion-safe:animate-kenburns" : ""}`}
              style={{ transformOrigin: origens[i % origens.length] }}
            />
          </div>
        );
      })}

    </div>

      {/* Bolinhas para escolher a foto (fora do bloco das fotos para ficar acima das camadas de cor) */}
      <div className="absolute bottom-[84px] right-4 z-10 flex gap-2 md:right-6" {...pausaNoMouse}>
        {fotos.map((f, i) => (
          <button
            key={f.src + i}
            type="button"
            onClick={() => irPara(i)}
            aria-label={`Mostrar foto ${i + 1}: ${f.alt}`}
            aria-current={i === atual}
            className={`h-2 rounded-full transition-all duration-300 ${i === atual ? "w-6 bg-white" : "w-2 bg-white/55 hover:bg-white/80"}`}
          />
        ))}
      </div>
    </>
  );
}
