import Image from "next/image";
import { site } from "@/config/site";
// Símbolo "HV" recortado de public/logo.png (a logo completa tem fundo preto)
import simbolo from "@/assets/logo-simbolo.png";

export function Monograma({ className = "h-10 w-10" }: { className?: string }) {
  return <Image src={simbolo} alt="" aria-hidden="true" className={`rounded-xl object-cover ${className}`} />;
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
    <span className="flex min-w-0 items-center gap-2 min-[360px]:gap-2.5">
      <Monograma className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="flex min-w-0 items-center gap-3">
        <span className="truncate whitespace-nowrap text-[16px] min-[360px]:text-[17px] font-semibold leading-tight tracking-tight text-brand sm:text-xl">{site.nome}</span>
        <span className="hidden whitespace-nowrap border-l border-line pl-3 text-sm text-muted sm:inline">{site.descricaoCurta}</span>
      </span>
    </span>
  );
}
