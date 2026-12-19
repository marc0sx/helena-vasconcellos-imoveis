"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Ctx = {
  favoritos: string[];
  alternar: (codigo: string) => void;
  ehFavorito: (codigo: string) => boolean;
};

const FavoritosContext = createContext<Ctx | null>(null);
const CHAVE = "hv:favoritos";

export function FavoritosProvider({ children }: { children: React.ReactNode }) {
  const [favoritos, setFavoritos] = useState<string[]>([]);

  useEffect(() => {
    try {
      const salvo = localStorage.getItem(CHAVE);
      if (salvo) setFavoritos(JSON.parse(salvo));
    } catch {}
  }, []);

  const alternar = useCallback((codigo: string) => {
    setFavoritos((atual) => {
      const novo = atual.includes(codigo) ? atual.filter((c) => c !== codigo) : [...atual, codigo];
      try {
        localStorage.setItem(CHAVE, JSON.stringify(novo));
      } catch {}
      return novo;
    });
  }, []);

  const ehFavorito = useCallback((codigo: string) => favoritos.includes(codigo), [favoritos]);

  return <FavoritosContext.Provider value={{ favoritos, alternar, ehFavorito }}>{children}</FavoritosContext.Provider>;
}

export function useFavoritos() {
  const ctx = useContext(FavoritosContext);
  if (!ctx) throw new Error("useFavoritos precisa estar dentro de FavoritosProvider");
  return ctx;
}
