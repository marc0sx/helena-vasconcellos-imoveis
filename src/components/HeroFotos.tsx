"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Fotos do banner principal. Troque, tire ou acrescente fotos aqui.
const fotos = [
  { id: "1600585154340-be6161a56a0c", alt: "Casa moderna iluminada ao entardecer" },
  { id: "1613490493576-7fde63acd811", alt: "Casa de alto padrão com piscina" },
  { id: "1600607687939-ce8a6c25118c", alt: "Sala de estar ampla e iluminada" },
  { id: "1594484208280-efa00f96fc21", alt: "Condomínio de apartamentos com piscina ao anoitecer" },
  { id: "1600596542815-ffad4c1539a9", alt: "Casa contemporânea com piscina" },
];

const TEMPO_POR_FOTO = 6000; // em milissegundos
// Cada foto aproxima a partir de um ponto diferente, para o movimento não ficar repetitivo
const origens = ["center", "right bottom", "left center", "center top", "right center"];

export default function HeroFotos() {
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
    // Quem pediu ao sistema para reduzir animações vê as fotos paradas
    if (pausado || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      setAnterior(atual);
      setAtual((atual + 1) % fotos.length);
    }, TEMPO_POR_FOTO);
    return () => clearTimeout(t);
  }, [atual, pausado]);

  return (
    <>
    <div className="absolute inset-y-0 right-0 isolate w-full overflow-hidden md:w-[56%]" {...pausaNoMouse}>
      {fotos.map((f, i) => {
        const visivel = i === atual;
        // a foto que está saindo continua aproximando enquanto some, sem "pulo"
        const animando = i === atual || i === anterior;
        return (
          <div
            key={f.id}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${visivel ? "z-[1] opacity-100" : "z-0 opacity-0"}`}
            aria-hidden={!visivel}
          >
            <Image
              src={`https://images.unsplash.com/photo-${f.id}?auto=format&fit=crop&w=1800&q=80`}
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
            key={f.id}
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
