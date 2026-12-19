// Peças visuais repetidas nas telas do painel
import type { StatusLead } from "@/data/demo";

export function TituloPagina({ titulo, descricao, children }: { titulo: string; descricao?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{titulo}</h1>
        {descricao && <p className="mt-1 text-sm text-muted">{descricao}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function Cartao({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-line bg-white shadow-[0_1px_3px_rgba(15,40,50,0.05)] ${className}`}>{children}</div>;
}

export const botaoPrimario =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50";
export const botaoSecundario =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand";
export const campo =
  "w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2.5 text-base outline-none transition focus:border-brand sm:text-sm";
export const rotulo = "mb-1 block text-[13px] font-medium text-ink";

export const nomeStatus: Record<StatusLead, string> = {
  novo: "Novo",
  "em-atendimento": "Em atendimento",
  concluido: "Concluído",
};

export const corStatus: Record<StatusLead, string> = {
  novo: "bg-gold-soft text-[#7a5a1c]",
  "em-atendimento": "bg-brand-soft text-brand",
  concluido: "bg-[#eef1f2] text-muted",
};
