"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";

type Aba = "venda" | "aluguel";
const opcoes = ["1", "2", "3", "4+"];

export default function Busca() {
  const router = useRouter();
  const [aba, setAba] = useState<Aba>("venda");
  const [termo, setTermo] = useState("");
  const [planta, setPlanta] = useState(true);
  const [pronto, setPronto] = useState(true);
  const [porCodigo, setPorCodigo] = useState(false);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const [valorMin, setValorMin] = useState("");
  const [valorMax, setValorMax] = useState("");
  const [areaMin, setAreaMin] = useState("");
  const [areaMax, setAreaMax] = useState("");
  const [dorms, setDorms] = useState<string | null>(null);
  const [vagas, setVagas] = useState<string | null>(null);

  function limpar() {
    setValorMin("");
    setValorMax("");
    setAreaMin("");
    setAreaMax("");
    setDorms(null);
    setVagas(null);
  }

  function buscar(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (porCodigo) {
      if (termo.trim()) p.set("codigo", termo.trim().toUpperCase());
    } else {
      p.set("finalidade", aba);
      if (termo.trim()) p.set("q", termo.trim());
      if (aba === "venda" && planta !== pronto) p.set("estagio", planta ? "na-planta" : "pronto");
      if (valorMin) p.set("valorMin", valorMin);
      if (valorMax) p.set("valorMax", valorMax);
      if (areaMin) p.set("areaMin", areaMin);
      if (areaMax) p.set("areaMax", areaMax);
      if (dorms) p.set("dorms", dorms.replace("+", ""));
      if (vagas) p.set("vagas", vagas.replace("+", ""));
    }
    router.push(`/imoveis?${p.toString()}`);
  }

  return (
    <div className="mx-auto w-full max-w-[860px]">
      <form onSubmit={buscar} className="rounded-xl bg-white shadow-[0_8px_30px_rgba(15,40,50,0.14)]">
        {/* Abas */}
        <div role="tablist" className="flex justify-center border-b border-line">
          {(["venda", "aluguel"] as Aba[]).map((a) => (
            <button
              key={a}
              type="button"
              role="tab"
              aria-selected={aba === a}
              onClick={() => setAba(a)}
              className={`relative w-32 py-4 text-[15px] font-medium transition sm:w-40 ${
                aba === a ? "text-brand" : "text-muted hover:text-ink"
              }`}
            >
              {a === "venda" ? "Comprar" : "Alugar"}
              <span
                className={`absolute inset-x-0 -bottom-px h-0.5 bg-brand transition-transform ${aba === a ? "scale-x-100" : "scale-x-0"}`}
              />
            </button>
          ))}
        </div>

        <div className="px-5 pb-5 pt-3 sm:px-8">
          <label className="flex items-center gap-3 border-b border-line py-3">
            <Search className="h-5 w-5 shrink-0 text-brand" />
            <span className="sr-only">{porCodigo ? "Código do imóvel" : "Busque pela região ou empreendimento"}</span>
            <input
              value={termo}
              onChange={(e) => setTermo(e.target.value)}
              placeholder={porCodigo ? "Digite o código do imóvel (ex.: HV1001)" : "Busque pela região, bairro ou empreendimento"}
              className="w-full bg-transparent text-[16px] text-ink outline-none placeholder:text-[#9aa7ad]"
            />
          </label>

          {!porCodigo && aba === "venda" && (
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <Check rotulo="Comprar na planta" marcado={planta} onChange={setPlanta} />
              <Check rotulo="Comprar pronto" marcado={pronto} onChange={setPronto} />
            </div>
          )}

          {filtrosAbertos && !porCodigo && (
            <div className="mt-5 grid grid-cols-1 gap-5 border-t border-line pt-5 md:grid-cols-2">
              <Faixa titulo="Valor (R$)" min={valorMin} max={valorMax} onMin={setValorMin} onMax={setValorMax} rotMin="Mínimo" rotMax="Máximo" />
              <Faixa titulo="Área do imóvel (m²)" min={areaMin} max={areaMax} onMin={setAreaMin} onMax={setAreaMax} rotMin="Mínima" rotMax="Máxima" />
              <Chips titulo="Dormitórios" valor={dorms} onChange={setDorms} />
              <Chips titulo="Vagas" valor={vagas} onChange={setVagas} />
              <div className="md:col-span-2">
                <button type="button" onClick={limpar} className="text-sm font-medium text-brand underline-offset-4 hover:underline">
                  Limpar filtros
                </button>
              </div>
            </div>
          )}

          <div className="mt-5 flex items-center justify-center gap-6">
            <button
              type="submit"
              className="rounded-lg bg-brand px-8 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:bg-brand-dark"
            >
              Buscar
            </button>
            {!porCodigo && (
              <button
                type="button"
                onClick={() => setFiltrosAbertos((v) => !v)}
                aria-expanded={filtrosAbertos}
                className="flex items-center gap-1.5 text-[15px] font-medium text-ink/80 hover:text-ink"
              >
                Filtros
                <ChevronDown className={`h-5 w-5 transition-transform ${filtrosAbertos ? "rotate-180" : ""}`} />
              </button>
            )}
          </div>
        </div>
      </form>

      <div className="mt-4 px-1">
        <Check rotulo="Buscar pelo código do imóvel" marcado={porCodigo} onChange={setPorCodigo} discreto />
      </div>
    </div>
  );
}

function Check({ rotulo, marcado, onChange, discreto }: { rotulo: string; marcado: boolean; onChange: (v: boolean) => void; discreto?: boolean }) {
  return (
    <label className={`flex cursor-pointer select-none items-center gap-2 text-sm ${discreto ? "text-muted" : "text-brand"}`}>
      <input type="checkbox" checked={marcado} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[var(--color-brand)]" />
      {rotulo}
    </label>
  );
}

function Faixa(props: {
  titulo: string;
  min: string;
  max: string;
  onMin: (v: string) => void;
  onMax: (v: string) => void;
  rotMin: string;
  rotMax: string;
}) {
  // text-base no celular: com letra menor que 16px o iPhone dá zoom ao tocar no campo.
  const campo = "w-full min-w-0 rounded-lg border border-line px-3 py-2.5 text-base leading-5 outline-none focus:border-brand sm:text-sm";
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-ink">{props.titulo}</legend>
      <div className="flex gap-3">
        <input inputMode="numeric" aria-label={props.rotMin} placeholder={props.rotMin} value={props.min} onChange={(e) => props.onMin(e.target.value.replace(/\D/g, ""))} className={campo} />
        <input inputMode="numeric" aria-label={props.rotMax} placeholder={props.rotMax} value={props.max} onChange={(e) => props.onMax(e.target.value.replace(/\D/g, ""))} className={campo} />
      </div>
    </fieldset>
  );
}

function Chips({ titulo, valor, onChange }: { titulo: string; valor: string | null; onChange: (v: string | null) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-ink">{titulo}</legend>
      <div className="flex gap-2">
        {opcoes.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={valor === o}
            onClick={() => onChange(valor === o ? null : o)}
            className={`h-10 min-w-12 rounded-full border px-4 text-sm font-medium transition ${
              valor === o ? "border-brand bg-brand text-white" : "border-line text-ink hover:border-brand"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
