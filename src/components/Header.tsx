"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Headset, Heart, Menu, X, ChevronRight } from "lucide-react";
import Logo from "./Logo";
import { useFavoritos } from "./Favoritos";
import { linkWhatsApp, site } from "@/config/site";

const menu = [
  { rotulo: "Comprar", href: "/imoveis?finalidade=venda" },
  { rotulo: "Alugar", href: "/imoveis?finalidade=aluguel" },
  { rotulo: "Lançamentos", href: "/imoveis?finalidade=venda&estagio=na-planta" },
  { rotulo: "Prontos para morar", href: "/imoveis?finalidade=venda&estagio=pronto" },
  { rotulo: "Meus imóveis favoritos", href: "/imoveis?favoritos=1" },
];

const menuServicos = [
  { rotulo: "Anuncie seu imóvel", href: linkWhatsApp("Olá! Quero anunciar meu imóvel com você.") },
  { rotulo: "Financiamento", href: linkWhatsApp("Olá! Quero simular um financiamento.") },
  { rotulo: "Avaliação do imóvel", href: linkWhatsApp("Olá! Quero avaliar meu imóvel.") },
  { rotulo: "Fale comigo", href: linkWhatsApp() },
];

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const { favoritos } = useFavoritos();

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    const fecharComEsc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fecharComEsc);
    return () => window.removeEventListener("keydown", fecharComEsc);
  }, [aberto]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
          <div className="flex min-w-0 items-center gap-2 min-[360px]:gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setAberto(true)}
              aria-label="Abrir menu"
              className="-ml-2 rounded-lg p-2 text-ink transition hover:bg-brand-soft"
            >
              <Menu className="h-6 w-6" />
            </button>
            <Link href="/" aria-label={`${site.nome} - página inicial`} className="min-w-0">
              <Logo />
            </Link>
          </div>

          <nav className="flex shrink-0 items-center sm:gap-2">
            <Link
              href="/imoveis?favoritos=1"
              aria-label="Meus imóveis favoritos"
              className="relative rounded-full p-1.5 text-brand transition hover:bg-brand-soft min-[360px]:p-2"
            >
              <Heart className="h-6 w-6" />
              <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
                {favoritos.length}
              </span>
            </Link>
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fale comigo"
              className="hidden rounded-full p-2 text-brand transition hover:bg-brand-soft min-[360px]:block"
            >
              <Headset className="h-6 w-6" />
            </a>
          </nav>
        </div>
      </header>

      {/* Menu lateral */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${aberto ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setAberto(false)}
      />
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full overflow-hidden w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
          aberto ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!aberto}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
          <Logo empilhado />
          <button type="button" onClick={() => setAberto(false)} aria-label="Fechar menu" className="rounded-lg p-2 hover:bg-brand-soft">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Imóveis</p>
          <ul className="mb-6">
            {menu.map((m) => (
              <li key={m.rotulo}>
                <Link
                  href={m.href}
                  onClick={() => setAberto(false)}
                  className="flex items-center justify-between border-b border-line py-3.5 text-[15px] font-medium text-ink hover:text-brand"
                >
                  {m.rotulo}
                  <ChevronRight className="h-4 w-4 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Serviços</p>
          <ul>
            {menuServicos.map((m) => (
              <li key={m.rotulo}>
                <a
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border-b border-line py-3.5 text-[15px] font-medium text-ink hover:text-brand"
                >
                  {m.rotulo}
                  <ChevronRight className="h-4 w-4 text-muted" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-line bg-brand-soft px-5 py-4 text-sm text-muted">
          <p className="font-semibold text-brand">{site.nome}</p>
          <p>{site.creci}</p>
          <p>{site.telefone}</p>
        </div>
      </aside>
    </>
  );
}
