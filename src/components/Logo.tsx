import { site } from "@/config/site";

export function Monograma({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="var(--color-brand)" />
      <path d="M10 21 24 10l14 11" fill="none" stroke="var(--color-gold)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="24" y="37" textAnchor="middle" fontFamily="var(--font-outfit), sans-serif" fontWeight="600" fontSize="15" letterSpacing="1" fill="#fff">
        HV
      </text>
    </svg>
  );
}

export default function Logo({ empilhado = false }: { empilhado?: boolean }) {
  if (empilhado) {
    return (
      <span className="flex items-center gap-2.5">
        <Monograma className="h-11 w-11 shrink-0" />
        <span className="leading-tight">
          <span className="block text-lg font-semibold tracking-tight text-brand">{site.nome}</span>
          <span className="block text-[13px] text-muted">{site.descricaoCurta}</span>
        </span>
      </span>
    );
  }
  return (
    <span className="flex items-center gap-2.5">
      <Monograma className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="flex items-center gap-3">
        <span className="whitespace-nowrap text-[17px] font-semibold leading-tight tracking-tight text-brand sm:text-xl">{site.nome}</span>
        <span className="hidden whitespace-nowrap border-l border-line pl-3 text-sm text-muted sm:inline">{site.descricaoCurta}</span>
      </span>
    </span>
  );
}
