"use client";

import { useState } from "react";
import { Heart, Share2, Check } from "lucide-react";
import { useFavoritos } from "../Favoritos";

export default function AcoesTitulo({ codigo, nome }: { codigo: string; nome: string }) {
  const { ehFavorito, alternar } = useFavoritos();
  const [copiado, setCopiado] = useState(false);
  const fav = ehFavorito(codigo);

  async function compartilhar() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: nome, url });
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {}
  }

  const cls = "flex h-10 w-10 items-center justify-center rounded-full border border-line text-brand transition hover:border-brand hover:bg-brand-soft";
  return (
    <div className="flex shrink-0 gap-2">
      <button type="button" onClick={() => alternar(codigo)} aria-pressed={fav} aria-label={fav ? "Remover dos favoritos" : "Salvar nos favoritos"} className={cls}>
        <Heart className={`h-5 w-5 ${fav ? "fill-brand" : ""}`} />
      </button>
      <button type="button" onClick={compartilhar} aria-label={copiado ? "Link copiado" : "Compartilhar"} title={copiado ? "Link copiado!" : "Compartilhar"} className={cls}>
        {copiado ? <Check className="h-5 w-5" /> : <Share2 className="h-5 w-5" />}
      </button>
    </div>
  );
}
