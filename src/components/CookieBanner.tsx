"use client";

import { useEffect, useState } from "react";

const CHAVE = "hv:cookies-ok";

export default function CookieBanner() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CHAVE)) setVisivel(true);
    } catch {}
  }, []);

  if (!visivel) return null;

  function aceitar() {
    try {
      localStorage.setItem(CHAVE, "1");
    } catch {}
    setVisivel(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/97 shadow-[0_-6px_20px_rgba(0,0,0,0.06)] backdrop-blur">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-5 py-4 sm:flex-row sm:justify-between sm:gap-8">
        <p className="text-[14px] leading-snug text-ink">
          Usamos cookies para personalizar sua navegação e melhorar sua experiência.{" "}
          <a href="#" className="text-brand underline underline-offset-2">
            Veja os termos
          </a>
          .
        </p>
        <button
          type="button"
          onClick={aceitar}
          className="w-full shrink-0 rounded-lg border border-brand px-12 py-2 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white sm:w-auto"
        >
          Entendi
        </button>
      </div>
    </div>
  );
}
