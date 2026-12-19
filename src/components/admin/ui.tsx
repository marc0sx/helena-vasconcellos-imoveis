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

// Botão de ligar/desligar (ex.: mostrar o imóvel no site)
export function Interruptor({
  ligado,
  onChange,
  rotuloLigado,
  rotuloDesligado,
  descricao,
}: {
  ligado: boolean;
  onChange: (ligado: boolean) => void;
  rotuloLigado: string;
  rotuloDesligado: string;
  descricao?: string; // nome lido por leitores de tela, ex.: "Mostrar Residencial X no site"
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligado}
      aria-label={descricao}
      onClick={() => onChange(!ligado)}
      className="group inline-flex items-center gap-2.5 rounded-full text-sm font-semibold text-ink outline-none"
    >
      <span
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 group-focus-visible:ring-2 group-focus-visible:ring-brand group-focus-visible:ring-offset-2 ${
          ligado ? "bg-brand" : "bg-[#cfd8db]"
        }`}
      >
        <span
          className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${ligado ? "translate-x-5" : ""}`}
        />
      </span>
      <span className={`min-w-[4.5rem] text-left ${ligado ? "text-brand" : "text-muted"}`}>{ligado ? rotuloLigado : rotuloDesligado}</span>
    </button>
  );
}
