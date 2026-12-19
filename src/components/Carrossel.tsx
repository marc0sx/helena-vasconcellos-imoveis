"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Faixa horizontal com setas, usada nas listas de imóveis e de artigos.
export default function Carrossel({ children, rotulo }: { children: React.ReactNode; rotulo: string }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(false);

  const atualizar = useCallback(() => {
    const el = trilho.current;
    if (!el) return;
    setPodeVoltar(el.scrollLeft > 4);
    setPodeAvancar(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    atualizar();
    const el = trilho.current;
    if (!el) return;
    const obs = new ResizeObserver(atualizar);
    obs.observe(el);
    return () => obs.disconnect();
  }, [atualizar]);

  function rolar(direcao: 1 | -1) {
    const el = trilho.current;
    if (el) el.scrollBy({ left: direcao * el.clientWidth * 0.85, behavior: "smooth" });
  }

  const seta =
    "absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand shadow-[0_4px_14px_rgba(0,0,0,0.15)] transition hover:bg-brand hover:text-white md:flex";

  return (
    <div className="relative">
      <div
        ref={trilho}
        onScroll={atualizar}
        role="region"
        aria-label={rotulo}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 pt-1 sm:-mx-6 sm:scroll-px-6 sm:px-6"
      >
        {children}
      </div>
      {podeVoltar && (
        <button type="button" onClick={() => rolar(-1)} aria-label="Anterior" className={`${seta} -left-5`}>
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}
      {podeAvancar && (
        <button type="button" onClick={() => rolar(1)} aria-label="Próximo" className={`${seta} -right-5`}>
          <ChevronRight className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
