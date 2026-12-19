"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useDados } from "@/components/Dados";
import { Cartao, Interruptor, TituloPagina, botaoPrimario, campo } from "@/components/admin/ui";
import { formatarPreco, nomeSecao, type Imovel } from "@/data/imoveis";
import { linkImovel } from "@/data/detalhes";

const normalizar = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function ListaImoveis() {
  const { imoveis, salvarImovel, excluirImovel } = useDados();
  const [busca, setBusca] = useState("");
  const [finalidade, setFinalidade] = useState("");
  const [status, setStatus] = useState("");

  const lista = imoveis.filter((i) => {
    if (finalidade && i.finalidade !== finalidade) return false;
    if (status === "publicados" && i.ativo === false) return false;
    if (status === "ocultos" && i.ativo !== false) return false;
    if (busca && !normalizar(`${i.nome} ${i.codigo} ${i.bairro} ${i.cidade}`).includes(normalizar(busca))) return false;
    return true;
  });

  function alternar(i: Imovel) {
    salvarImovel({ ...i, ativo: i.ativo === false });
  }

  function excluir(i: Imovel) {
    if (confirm(`Excluir "${i.nome}" (${i.codigo})? Se ele só foi vendido, você pode apenas ocultá-lo do site.`)) excluirImovel(i.codigo);
  }

  return (
    <>
      <TituloPagina titulo="Imóveis" descricao={`${imoveis.length} cadastrados · ${imoveis.filter((i) => i.ativo !== false).length} aparecendo no site`}>
        <Link href="/admin/imoveis/editar" className={botaoPrimario}>
          <Plus className="h-4 w-4" /> Novo imóvel
        </Link>
      </TituloPagina>

      <Cartao className="mb-4 grid grid-cols-1 gap-3 p-4 sm:grid-cols-[1fr_180px_180px]">
        <label className="relative">
          <span className="sr-only">Buscar</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por nome, código ou bairro" className={`${campo} pl-9`} />
        </label>
        <select value={finalidade} onChange={(e) => setFinalidade(e.target.value)} className={campo} aria-label="Finalidade">
          <option value="">Venda e aluguel</option>
          <option value="venda">Venda</option>
          <option value="aluguel">Aluguel</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={campo} aria-label="Situação">
          <option value="">Todos</option>
          <option value="publicados">No site</option>
          <option value="ocultos">Ocultos</option>
        </select>
      </Cartao>

      <Cartao>
        <ul className="divide-y divide-line">
          {lista.map((i) => {
            const publicado = i.ativo !== false;
            return (
              <li key={i.codigo} className={`flex flex-wrap items-center gap-4 px-4 py-3.5 sm:flex-nowrap ${publicado ? "" : "bg-[#fafbfb]"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i.imagem} alt="" className={`h-16 w-24 shrink-0 rounded-lg object-cover ${publicado ? "" : "opacity-50 grayscale"}`} />
                <div className="min-w-0 flex-1 basis-48">
                  <p className="truncate font-semibold text-ink">{i.nome}</p>
                  <p className="truncate text-[13px] text-muted">
                    {i.codigo} · {i.tipo} {i.finalidade === "aluguel" ? "para alugar" : "à venda"} · {i.bairro}
                  </p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-2 text-[13px]">
                    <span className="font-semibold text-brand">{formatarPreco(i) ?? "Sob consulta"}</span>
                    {i.secao && <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand">{nomeSecao[i.secao]}</span>}
                  </p>
                </div>

                <Interruptor ligado={publicado} onChange={() => alternar(i)} rotuloLigado="No site" rotuloDesligado="Oculto" descricao={`Mostrar ${i.nome} no site`} />

                <div className="flex gap-1">
                  <Link href={`/admin/imoveis/editar?c=${i.codigo}`} className="rounded-lg p-2 text-brand hover:bg-brand-soft" aria-label={`Editar ${i.nome}`} title="Editar">
                    <Pencil className="h-5 w-5" />
                  </Link>
                  <Link href={linkImovel(i)} target="_blank" className="rounded-lg p-2 text-brand hover:bg-brand-soft" aria-label={`Ver ${i.nome} no site`} title="Ver no site">
                    <ExternalLink className="h-5 w-5" />
                  </Link>
                  <button type="button" onClick={() => excluir(i)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label={`Excluir ${i.nome}`} title="Excluir">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </li>
            );
          })}
          {lista.length === 0 && <li className="px-5 py-10 text-center text-sm text-muted">Nenhum imóvel encontrado.</li>}
        </ul>
      </Cartao>
    </>
  );
}
