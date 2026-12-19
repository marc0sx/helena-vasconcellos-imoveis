"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarClock, Mail, MessageSquare, Phone, Trash2 } from "lucide-react";
import { useDados } from "@/components/Dados";
import { WhatsApp } from "@/components/IconesSociais";
import { Cartao, TituloPagina, campo, corStatus, nomeStatus } from "@/components/admin/ui";
import type { Lead, StatusLead } from "@/data/demo";
import { linkImovel } from "@/data/detalhes";
import { dataCurta, soDigitos, tempoAtras } from "@/lib/formatos";

const filtros: { valor: StatusLead | ""; rotulo: string }[] = [
  { valor: "", rotulo: "Todos" },
  { valor: "novo", rotulo: "Novos" },
  { valor: "em-atendimento", rotulo: "Em atendimento" },
  { valor: "concluido", rotulo: "Concluídos" },
];

export default function Contatos() {
  const { leads, atualizarLead, excluirLead } = useDados();
  const [filtro, setFiltro] = useState<StatusLead | "">("");
  const lista = leads.filter((l) => !filtro || l.status === filtro);

  return (
    <>
      <TituloPagina titulo="Contatos" descricao="Pessoas que pediram informações ou agendaram visitas pelo site." />

      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
        {filtros.map(({ valor, rotulo }) => {
          const qtd = valor ? leads.filter((l) => l.status === valor).length : leads.length;
          return (
            <button
              key={rotulo}
              type="button"
              onClick={() => setFiltro(valor)}
              className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                filtro === valor ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand"
              }`}
            >
              {rotulo} ({qtd})
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {lista.map((l) => (
          <CartaoLead key={l.id} lead={l} onMudar={(m) => atualizarLead(l.id, m)} onExcluir={() => confirm(`Excluir o contato de ${l.nome}?`) && excluirLead(l.id)} />
        ))}
        {lista.length === 0 && (
          <Cartao className="px-5 py-12 text-center text-sm text-muted">Nenhum contato aqui. Quando alguém preencher o formulário de um imóvel, ele aparece nesta lista.</Cartao>
        )}
      </div>
    </>
  );
}

function CartaoLead({ lead: l, onMudar, onExcluir }: { lead: Lead; onMudar: (m: Partial<Lead>) => void; onExcluir: () => void }) {
  const [anotacao, setAnotacao] = useState(l.anotacao ?? "");
  const primeiroNome = l.nome.split(" ")[0];
  const mensagem =
    l.tipo === "visita"
      ? `Olá, ${primeiroNome}! Aqui é a Helena Vasconcellos. Recebi seu pedido de visita ao ${l.imovelNome}. Podemos confirmar?`
      : `Olá, ${primeiroNome}! Aqui é a Helena Vasconcellos. Vi seu interesse no ${l.imovelNome}. Posso te ajudar?`;
  const whats = `https://wa.me/55${soDigitos(l.celular)}?text=${encodeURIComponent(mensagem)}`;

  return (
    <Cartao className={`p-5 ${l.status === "novo" ? "border-l-4 border-l-gold" : ""}`}>
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1 basis-60">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-ink">{l.nome}</p>
            <span className="text-[12px] text-muted">{tempoAtras(l.recebidoEm)}</span>
          </div>
          <p className="mt-1 text-sm text-ink">
            {l.tipo === "visita" ? <CalendarClock className="mr-1.5 inline h-4 w-4 align-[-3px] text-gold" /> : <MessageSquare className="mr-1.5 inline h-4 w-4 align-[-3px] text-gold" />}
            {l.tipo === "visita" ? "Quer visitar" : "Tem interesse em"}{" "}
            <Link href={linkImovel({ codigo: l.imovelCodigo })} target="_blank" className="font-medium text-brand underline-offset-2 hover:underline">
              {l.imovelNome}
            </Link>
            <span className="text-muted"> ({l.imovelCodigo})</span>
          </p>
          {l.tipo === "visita" && l.dataVisita && (
            <p className="mt-1 text-sm text-muted">
              Dia {dataCurta(l.dataVisita)} · {l.periodo}
            </p>
          )}
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            <a href={`tel:${soDigitos(l.celular)}`} className="flex items-center gap-1.5 hover:text-brand">
              <Phone className="h-4 w-4" /> {l.celular}
            </a>
            {l.email && (
              <a href={`mailto:${l.email}`} className="flex items-center gap-1.5 hover:text-brand">
                <Mail className="h-4 w-4" /> {l.email}
              </a>
            )}
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <select
            value={l.status}
            onChange={(e) => onMudar({ status: e.target.value as StatusLead })}
            aria-label={`Situação do contato de ${l.nome}`}
            className={`rounded-full border-0 py-1.5 pl-3 pr-8 text-base font-semibold sm:text-[13px] ${corStatus[l.status]}`}
          >
            {(Object.keys(nomeStatus) as StatusLead[]).map((s) => (
              <option key={s} value={s}>
                {nomeStatus[s]}
              </option>
            ))}
          </select>
          <a
            href={whats}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => l.status === "novo" && onMudar({ status: "em-atendimento" })}
            className="flex items-center gap-1.5 rounded-lg bg-[#25d366] px-3 py-2 text-sm font-semibold text-white hover:brightness-95"
          >
            <WhatsApp className="h-4 w-4" /> Responder
          </a>
          <button type="button" onClick={onExcluir} className="ml-auto rounded-lg p-2 text-red-600 hover:bg-red-50 sm:ml-0" aria-label={`Excluir contato de ${l.nome}`}>
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      <textarea
        value={anotacao}
        onChange={(e) => setAnotacao(e.target.value)}
        onBlur={() => anotacao !== (l.anotacao ?? "") && onMudar({ anotacao })}
        rows={1}
        placeholder="Anotações (só você vê)"
        aria-label={`Anotações sobre ${l.nome}`}
        className={`${campo} mt-3 resize-y bg-[#fafbfb]`}
      />
    </Cartao>
  );
}
