"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import CardImovel from "@/components/CardImovel";
import { useFavoritos } from "@/components/Favoritos";
import { nomeEstagio, type Estagio } from "@/data/imoveis";
import { useDados } from "@/components/Dados";
import { linkWhatsApp } from "@/config/site";

const normalizar = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Resultados() {
  const params = useSearchParams();
  const filtros: Record<string, string> = Object.fromEntries(params.entries());
  const { favoritos } = useFavoritos();
  const { imoveisPublicos: imoveis } = useDados();
  const chave = JSON.stringify(filtros);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [chave]);
  const num = (k: string) => (filtros[k] ? Number(filtros[k]) : null);

  const lista = imoveis.filter((i) => {
    if (filtros.favoritos) return favoritos.includes(i.codigo);
    if (filtros.codigo) return i.codigo.toUpperCase() === filtros.codigo.toUpperCase();
    if (filtros.finalidade && i.finalidade !== filtros.finalidade) return false;
    if (filtros.estagio === "pronto" && i.estagio !== "pronto") return false;
    if (filtros.estagio === "na-planta" && i.estagio === "pronto") return false;
    if (filtros.tipo && !i.tipo.startsWith(filtros.tipo)) return false;
    if (filtros.q) {
      const alvo = normalizar(`${i.nome} ${i.bairro} ${i.cidade} ${i.endereco}`);
      if (!normalizar(filtros.q).split(/\s+/).every((p) => alvo.includes(p))) return false;
    }
    const vMin = num("valorMin"), vMax = num("valorMax"), aMin = num("areaMin"), aMax = num("areaMax"), d = num("dorms"), v = num("vagas");
    if (vMin != null && (i.preco == null || i.preco < vMin)) return false;
    if (vMax != null && (i.preco == null || i.preco > vMax)) return false;
    if (aMin != null && i.areaMax < aMin) return false;
    if (aMax != null && i.areaMin > aMax) return false;
    if (d != null && i.dormitoriosMax < d) return false;
    if (v != null && i.vagas < v) return false;
    return true;
  });

  let titulo = filtros.finalidade === "aluguel" ? "Imóveis para alugar" : "Imóveis à venda";
  if (filtros.favoritos) titulo = "Meus imóveis favoritos";
  else if (filtros.codigo) titulo = `Imóvel código ${filtros.codigo.toUpperCase()}`;
  else if (filtros.estagio) titulo = `${titulo} - ${nomeEstagio[filtros.estagio as Estagio] ?? ""}`;

  return (
    <section className="mx-auto min-h-[60vh] max-w-6xl px-4 py-10 sm:px-6">
      <nav className="mb-3 text-sm text-muted">
        <Link href="/" className="hover:text-brand">
          Início
        </Link>{" "}
        / Imóveis
      </nav>
      <h1 className="text-3xl font-medium tracking-tight text-ink">{titulo}</h1>
      <p className="mt-1 text-muted">
        {lista.length} {lista.length === 1 ? "imóvel encontrado" : "imóveis encontrados"}
        {filtros.q ? ` para "${filtros.q}"` : ""}
      </p>

      {lista.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lista.map((i) => (
            <CardImovel key={i.codigo} imovel={i} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl bg-brand-soft p-10 text-center">
          <p className="text-lg font-medium text-ink">
            {filtros.favoritos ? "Você ainda não salvou nenhum imóvel." : "Não encontrei imóveis com esses filtros por aqui."}
          </p>
          <p className="mt-2 text-muted">
            {filtros.favoritos ? "Toque no coração dos imóveis para salvá-los aqui." : "Me conte o que você procura que eu busco para você."}
          </p>
          <a
            href={linkWhatsApp("Olá! Estou procurando um imóvel e não encontrei no site. Pode me ajudar?")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-lg bg-brand px-7 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            Falar no WhatsApp
          </a>
        </div>
      )}
    </section>
  );
}
