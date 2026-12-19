"use client";

import { useState } from "react";
import { CalendarDays, ShieldCheck } from "lucide-react";
import { WhatsApp } from "../IconesSociais";
import { linkWhatsApp } from "@/config/site";
import { useDados } from "../Dados";

type Props = {
  idBase: string; // o formulário aparece 2x (lateral e celular), então os ids precisam ser diferentes
  nome: string;
  codigo: string;
  finalidade: "venda" | "aluguel";
  preco: number | null;
  condominio: number | null;
  iptu: number | null;
};

const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function mascaraCelular(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export default function Contato({ idBase, nome, codigo, finalidade, preco, condominio, iptu }: Props) {
  const [aba, setAba] = useState<"contato" | "visita">("contato");
  const [form, setForm] = useState({ nome: "", email: "", celular: "", data: "", periodo: "Manhã" });
  const [erro, setErro] = useState("");
  const [enviado, setEnviado] = useState(false);
  const { adicionarLead } = useDados();
  const set = (campo: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [campo]: campo === "celular" ? mascaraCelular(e.target.value) : e.target.value }));

  const hoje = new Date().toISOString().slice(0, 10);

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nome.trim() || form.celular.replace(/\D/g, "").length < 10) {
      setErro("Preencha seu nome e um celular com DDD.");
      return;
    }
    if (aba === "visita" && !form.data) {
      setErro("Escolha o dia da visita.");
      return;
    }
    setErro("");
    // Guarda o contato no painel da corretora (/admin/contatos)
    adicionarLead({
      tipo: aba,
      nome: form.nome.trim(),
      celular: form.celular,
      email: aba === "contato" && form.email ? form.email : undefined,
      imovelCodigo: codigo,
      imovelNome: nome,
      dataVisita: aba === "visita" ? form.data : undefined,
      periodo: aba === "visita" ? form.periodo : undefined,
    });
    setEnviado(true);
    const linhas =
      aba === "contato"
        ? [`Olá! Tenho interesse no imóvel "${nome}" (código ${codigo}).`, "", `Nome: ${form.nome}`, `Celular: ${form.celular}`, form.email ? `E-mail: ${form.email}` : null]
        : [
            `Olá! Quero agendar uma visita ao imóvel "${nome}" (código ${codigo}).`,
            "",
            `Nome: ${form.nome}`,
            `Celular: ${form.celular}`,
            `Dia: ${form.data.split("-").reverse().join("/")}`,
            `Período: ${form.periodo}`,
          ];
    window.open(linkWhatsApp(linhas.filter((l) => l !== null).join("\n")), "_blank", "noopener");
  }

  // text-base no celular: com letra menor que 16px o iPhone dá zoom ao tocar no campo.
  // min-w-0: impede o campo de data de ficar mais largo que a coluna no Safari.
  const campo =
    "w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2.5 text-base leading-5 outline-none transition focus:border-brand sm:text-sm";
  const rotulo = "mb-1 block text-[13px] font-medium text-ink";

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_10px_30px_rgba(15,40,50,0.10)]">
      {/* Preço */}
      <div className="border-b border-line bg-brand-soft/60 px-5 py-4">
        {preco != null ? (
          <>
            <p className="text-[13px] text-muted">{finalidade === "aluguel" ? "Aluguel" : "A partir de"}</p>
            <p className="text-2xl font-semibold text-brand">
              {reais(preco)}
              {finalidade === "aluguel" && <span className="text-base font-normal text-muted">/mês</span>}
            </p>
          </>
        ) : (
          <p className="text-lg font-semibold text-brand">Valores sob consulta</p>
        )}
        {(condominio != null || iptu != null) && (
          <div className="mt-2 flex gap-5 text-[13px] text-muted">
            {condominio != null && (
              <span>
                Condomínio <strong className="font-semibold text-ink">{reais(condominio)}</strong>
              </span>
            )}
            {iptu != null && (
              <span>
                IPTU <strong className="font-semibold text-ink">{reais(iptu)}</strong>
              </span>
            )}
          </div>
        )}
      </div>

      <div role="tablist" className="grid grid-cols-2 border-b border-line">
        {(["contato", "visita"] as const).map((a) => (
          <button
            key={a}
            type="button"
            role="tab"
            aria-selected={aba === a}
            onClick={() => setAba(a)}
            className={`relative py-3.5 text-sm font-medium transition ${aba === a ? "text-brand" : "text-muted hover:text-ink"}`}
          >
            {a === "contato" ? "Entrar em contato" : "Agende sua visita"}
            <span className={`absolute inset-x-4 -bottom-px h-0.5 bg-brand transition-transform ${aba === a ? "scale-x-100" : "scale-x-0"}`} />
          </button>
        ))}
      </div>

      <form onSubmit={enviar} className="space-y-3 p-5" noValidate>
        <div>
          <label htmlFor={`${idBase}-nome`} className={rotulo}>
            Seu nome
          </label>
          <input id={`${idBase}-nome`} value={form.nome} onChange={set("nome")} placeholder="Digite seu nome" autoComplete="name" className={campo} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {aba === "contato" ? (
            <div>
              <label htmlFor={`${idBase}-email`} className={rotulo}>
                E-mail
              </label>
              <input id={`${idBase}-email`} type="email" value={form.email} onChange={set("email")} placeholder="seu@e-mail.com" autoComplete="email" className={campo} />
            </div>
          ) : (
            <div>
              <label htmlFor={`${idBase}-data`} className={rotulo}>
                Dia
              </label>
              <input id={`${idBase}-data`} type="date" min={hoje} value={form.data} onChange={set("data")} className={campo} />
            </div>
          )}
          <div>
            <label htmlFor={`${idBase}-celular`} className={rotulo}>
              Celular
            </label>
            <input
              id={`${idBase}-celular`}
              inputMode="tel"
              value={form.celular}
              onChange={set("celular")}
              placeholder="(11) 99999-9999"
              autoComplete="tel"
              className={campo}
            />
          </div>
        </div>
        {aba === "visita" && (
          <div>
            <label htmlFor={`${idBase}-periodo`} className={rotulo}>
              Melhor período
            </label>
            <select id={`${idBase}-periodo`} value={form.periodo} onChange={set("periodo")} className={campo}>
              <option>Manhã</option>
              <option>Tarde</option>
              <option>Noite</option>
            </select>
          </div>
        )}

        {erro && <p className="text-[13px] text-red-600">{erro}</p>}
        {enviado && !erro && (
          <p className="rounded-lg bg-brand-soft px-3 py-2 text-[13px] text-brand">
            Recebido! A Helena vai falar com você. Se o WhatsApp não abriu, toque no botão verde.
          </p>
        )}

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button type="submit" className="flex items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-dark">
            {aba === "contato" ? "Enviar contato" : (
              <>
                <CalendarDays className="h-4 w-4" /> Agendar
              </>
            )}
          </button>
          <a
            href={linkWhatsApp(`Olá! Tenho interesse no imóvel "${nome}" (código ${codigo}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg bg-[#25d366] py-3 text-sm font-semibold text-white transition hover:brightness-95"
          >
            <WhatsApp className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </form>

      <div className="space-y-1 border-t border-line px-5 py-3 text-center text-[12px] text-muted">
        <p className="flex items-center justify-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-brand" /> Seus dados vão direto para a corretora pelo WhatsApp.
        </p>
        <p>
          Código do imóvel: <strong className="font-semibold text-ink">{codigo}</strong>
        </p>
      </div>
    </div>
  );
}
