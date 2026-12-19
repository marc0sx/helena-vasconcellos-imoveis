"use client";

import Link from "next/link";
import { ArrowRight, Building2, CalendarClock, EyeOff, Inbox, Plus } from "lucide-react";
import { useDados } from "@/components/Dados";
import { Cartao, TituloPagina, botaoPrimario, corStatus, nomeStatus } from "@/components/admin/ui";
import { nomeSecao, type Secao } from "@/data/imoveis";
import { dataCurta, tempoAtras } from "@/lib/formatos";

export default function Painel() {
  const { imoveis, leads } = useDados();
  const publicados = imoveis.filter((i) => i.ativo !== false);
  const hoje = new Date().toISOString().slice(0, 10);
  const visitas = leads
    .filter((l) => l.tipo === "visita" && l.dataVisita && l.dataVisita >= hoje && l.status !== "concluido")
    .sort((a, b) => (a.dataVisita! < b.dataVisita! ? -1 : 1));
  const novos = leads.filter((l) => l.status === "novo");

  const numeros = [
    { rotulo: "Imóveis no site", valor: publicados.length, icone: Building2, href: "/admin/imoveis" },
    { rotulo: "Imóveis ocultos", valor: imoveis.length - publicados.length, icone: EyeOff, href: "/admin/imoveis" },
    { rotulo: "Contatos novos", valor: novos.length, icone: Inbox, href: "/admin/contatos" },
    { rotulo: "Visitas marcadas", valor: visitas.length, icone: CalendarClock, href: "/admin/contatos" },
  ];

  return (
    <>
      <TituloPagina titulo="Olá, Helena!" descricao="Resumo do seu site e dos contatos recebidos.">
        <Link href="/admin/imoveis/editar" className={botaoPrimario}>
          <Plus className="h-4 w-4" /> Novo imóvel
        </Link>
      </TituloPagina>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {numeros.map(({ rotulo, valor, icone: Icone, href }) => (
          <Link key={rotulo} href={href}>
            <Cartao className="p-5 transition hover:border-brand">
              <Icone className="h-5 w-5 text-brand" />
              <p className="mt-3 text-3xl font-semibold text-ink">{valor}</p>
              <p className="text-sm text-muted">{rotulo}</p>
            </Cartao>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Cartao>
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="font-semibold text-ink">Últimos contatos</h2>
            <Link href="/admin/contatos" className="flex items-center gap-1 text-sm font-semibold text-brand">
              Ver todos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {leads.slice(0, 5).map((l) => (
              <li key={l.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">{l.nome}</p>
                  <p className="truncate text-[13px] text-muted">
                    {l.tipo === "visita" ? "Quer visitar" : "Interesse em"} {l.imovelNome}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${corStatus[l.status]}`}>{nomeStatus[l.status]}</span>
                  <p className="mt-1 text-[12px] text-muted">{tempoAtras(l.recebidoEm)}</p>
                </div>
              </li>
            ))}
            {leads.length === 0 && <li className="px-5 py-8 text-center text-sm text-muted">Nenhum contato ainda.</li>}
          </ul>
        </Cartao>

        <div className="space-y-6">
          <Cartao>
            <h2 className="border-b border-line px-5 py-4 font-semibold text-ink">Próximas visitas</h2>
            <ul className="divide-y divide-line">
              {visitas.slice(0, 4).map((l) => (
                <li key={l.id} className="flex gap-3 px-5 py-3.5">
                  <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <span className="text-sm font-bold leading-none">{dataCurta(l.dataVisita!).slice(0, 2)}</span>
                    <span className="text-[10px] leading-none">{dataCurta(l.dataVisita!).slice(3, 5)}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{l.nome}</p>
                    <p className="truncate text-[13px] text-muted">
                      {l.periodo} · {l.imovelNome}
                    </p>
                  </div>
                </li>
              ))}
              {visitas.length === 0 && <li className="px-5 py-6 text-center text-sm text-muted">Nenhuma visita marcada.</li>}
            </ul>
          </Cartao>

          <Cartao>
            <h2 className="border-b border-line px-5 py-4 font-semibold text-ink">Página inicial do site</h2>
            <ul className="divide-y divide-line">
              {(Object.keys(nomeSecao) as Secao[]).map((s) => (
                <li key={s} className="flex justify-between px-5 py-3 text-sm">
                  <span className="text-muted">{nomeSecao[s]}</span>
                  <span className="font-semibold text-ink">{publicados.filter((i) => i.secao === s).length} imóveis</span>
                </li>
              ))}
            </ul>
          </Cartao>
        </div>
      </div>
    </>
  );
}
