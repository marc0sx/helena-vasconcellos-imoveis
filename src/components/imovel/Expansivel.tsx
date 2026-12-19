"use client";

import { useState } from "react";

// Mostra só o começo do conteúdo e um botão "Ver mais"
export default function Expansivel({ children, alturaFechada = 150 }: { children: React.ReactNode; alturaFechada?: number }) {
  const [aberto, setAberto] = useState(false);
  return (
    <div>
      <div className="relative overflow-hidden transition-[max-height] duration-300" style={{ maxHeight: aberto ? 2000 : alturaFechada }}>
        {children}
        {!aberto && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent" />}
      </div>
      <button type="button" onClick={() => setAberto((v) => !v)} className="mt-2 text-sm font-semibold text-brand underline-offset-4 hover:underline">
        {aberto ? "Ver menos" : "Ver mais"}
      </button>
    </div>
  );
}
