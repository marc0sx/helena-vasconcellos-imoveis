"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Building2, ExternalLink, Images, Inbox, Info, LayoutDashboard, LogOut, RotateCcw } from "lucide-react";
import { Monograma } from "../Logo";
import { useDados } from "../Dados";
import { estaLogado, sair } from "@/lib/sessao";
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
  const [logado, setLogado] = useState<boolean | null>(null);
  const ehLogin = caminho === "/admin";

  useEffect(() => {
    const ok = estaLogado();
    setLogado(ok);
    if (!ok && !ehLogin) router.replace("/admin");
  }, [caminho, ehLogin, router]);

  if (logado === null) return <div className="min-h-screen bg-[#f4f7f8]" />;
  if (ehLogin) return <>{children}</>;
  if (!logado) return <div className="min-h-screen bg-[#f4f7f8]" />;

  const novos = leads.filter((l) => l.status === "novo").length;

  async function restaurar() {
    if (!confirm("Voltar todos os imóveis, contatos e fotos do banner para os dados originais da demonstração? O que foi cadastrado será perdido.")) return;
    await restaurarDemonstracao();
    router.push("/admin/painel");
  }

  function encerrar() {
    sair();
    router.replace("/admin");
  }

  const itemMenu = (ativo: boolean) =>
    `flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition ${
      ativo ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-[#f4f7f8] lg:flex">
      {/* Menu lateral (computador) / barra do topo (celular) */}
      <aside className="bg-brand-dark text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col">
        <div className="flex items-center gap-3 px-5 py-4 lg:py-6">
          <Monograma className="h-10 w-10" />
          <div className="leading-tight">
            <p className="font-semibold">{site.nome}</p>
            <p className="text-xs text-white/60">Painel da corretora</p>
          </div>
        </div>
        <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {menu.map(({ href, rotulo, icone: Icone }) => (
            <Link key={href} href={href} className={itemMenu(caminho.startsWith(href))}>
              <Icone className="h-5 w-5" />
              {rotulo}
              {href === "/admin/contatos" && novos > 0 && (
                <span className="ml-auto rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-brand-dark">{novos}</span>
              )}
            </Link>
          ))}
          <Link href="/" target="_blank" className={`${itemMenu(false)} lg:mt-auto`}>
            <ExternalLink className="h-5 w-5" /> Ver o site
          </Link>
          <button type="button" onClick={restaurar} className={itemMenu(false)}>
            <RotateCcw className="h-5 w-5" /> Restaurar demonstração
          </button>
          <button type="button" onClick={encerrar} className={`${itemMenu(false)} lg:mb-4`}>
            <LogOut className="h-5 w-5" /> Sair
          </button>
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2 border-b border-gold/30 bg-gold-soft px-5 py-2.5 text-[13px] text-[#6d5420] sm:px-8">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Demonstração:</strong> as alterações ficam salvas só neste navegador e aparecem no site aberto nele. Na versão final, os dados
            ficarão num banco de dados.
          </p>
        </div>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-8">{children}</div>
      </div>
    </div>
  );
}
