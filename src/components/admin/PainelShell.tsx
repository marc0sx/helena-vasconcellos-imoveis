"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Building2, ExternalLink, Images, Inbox, Info, LayoutDashboard, Menu, RotateCcw, X } from "lucide-react";
import { Monograma } from "../Logo";
import { useDados } from "../Dados";
import { site } from "@/config/site";

const menu = [
  { href: "/admin/painel", rotulo: "Painel", icone: LayoutDashboard },
  { href: "/admin/imoveis", rotulo: "Imóveis", icone: Building2 },
  { href: "/admin/contatos", rotulo: "Contatos", icone: Inbox },
  { href: "/admin/banner", rotulo: "Banner", icone: Images },
];

export default function PainelShell({ children }: { children: React.ReactNode }) {
  const caminho = usePathname().replace(/\/$/, "");
  const router = useRouter();
  const { leads, restaurarDemonstracao } = useDados();
  const [menuAberto, setMenuAberto] = useState(false);

  // Fecha o menu ao trocar de tela
  useEffect(() => {
    setMenuAberto(false);
  }, [caminho]);

  // Com o menu aberto (celular): trava a rolagem da página e fecha com Esc
  useEffect(() => {
    if (!menuAberto) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const fecharComEsc = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
    window.addEventListener("keydown", fecharComEsc);
    return () => {
      html.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", fecharComEsc);
    };
  }, [menuAberto]);

  const novos = leads.filter((l) => l.status === "novo").length;

  async function restaurar() {
    if (!confirm("Voltar todos os imóveis, contatos e fotos do banner para os dados originais da demonstração? O que foi cadastrado será perdido.")) return;
    setMenuAberto(false);
    await restaurarDemonstracao();
    router.push("/admin/painel");
  }

  const itemMenu = (ativo: boolean) =>
    `flex w-full items-center gap-3 rounded-lg px-3 py-3 text-[15px] font-medium transition lg:py-2.5 lg:text-sm ${
      ativo ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
    }`;

  const marca = (
    <div className="flex min-w-0 items-center gap-3">
      <Monograma className="h-10 w-10 shrink-0" />
      <div className="min-w-0 leading-tight">
        <p className="truncate font-semibold">{site.nome}</p>
        <p className="truncate text-xs text-white/60">Painel da corretora</p>
      </div>
    </div>
  );

  const navegacao = (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 pb-4">
      {menu.map(({ href, rotulo, icone: Icone }) => (
        <Link key={href} href={href} className={itemMenu(caminho.startsWith(href))} aria-current={caminho.startsWith(href) ? "page" : undefined}>
          <Icone className="h-5 w-5 shrink-0" />
          {rotulo}
          {href === "/admin/contatos" && novos > 0 && (
            <span className="ml-auto rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-brand-dark">{novos}</span>
          )}
        </Link>
      ))}
      <div className="mt-auto space-y-1 border-t border-white/10 pt-3">
        <Link href="/" target="_blank" className={itemMenu(false)}>
          <ExternalLink className="h-5 w-5 shrink-0" /> Ver o site
        </Link>
        <button type="button" onClick={restaurar} className={itemMenu(false)}>
          <RotateCcw className="h-5 w-5 shrink-0" /> Restaurar demonstração
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-dvh bg-[#f4f7f8] lg:flex">
      {/* Computador: menu lateral fixo */}
      <aside className="hidden bg-brand-dark text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:flex-col">
        <div className="px-5 py-6">{marca}</div>
        {navegacao}
      </aside>

      {/* Celular: barra do topo com o botão do menu */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-3 bg-brand-dark px-4 py-3 text-white lg:hidden">
        {marca}
        <button
          type="button"
          onClick={() => setMenuAberto(true)}
          className="relative -mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-white/10"
          aria-label="Abrir menu"
          aria-expanded={menuAberto}
          aria-controls="menu-painel"
        >
          <Menu className="h-6 w-6" />
          {novos > 0 && (
            <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-brand-dark">
              {novos}
            </span>
          )}
        </button>
      </header>

      {/* Celular: menu que desliza da esquerda */}
      <div
        className={`fixed inset-0 z-50 bg-black/45 transition-opacity duration-300 lg:hidden ${menuAberto ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setMenuAberto(false)}
        aria-hidden="true"
      />
      <aside
        id="menu-painel"
        className={`fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-xs flex-col overflow-hidden bg-brand-dark text-white shadow-2xl transition-transform duration-300 lg:hidden ${
          menuAberto ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Menu do painel"
        aria-hidden={!menuAberto}
        inert={!menuAberto}
      >
        <div className="flex items-center justify-between gap-2 px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))]">
          {marca}
          <button type="button" onClick={() => setMenuAberto(false)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-white/10" aria-label="Fechar menu">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex flex-1 flex-col overflow-hidden pb-[env(safe-area-inset-bottom)]">{navegacao}</div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2 border-b border-gold/30 bg-gold-soft px-4 py-2.5 text-[12px] text-[#6d5420] sm:px-8 sm:text-[13px]">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Demonstração:</strong> as alterações ficam salvas só neste navegador.
            <span className="hidden sm:inline"> Na versão final, os dados ficarão num banco de dados.</span>
          </p>
        </div>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-8">{children}</div>
      </div>
    </div>
  );
}
