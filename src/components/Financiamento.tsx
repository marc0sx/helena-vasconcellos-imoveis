import { Check } from "lucide-react";
import { linkWhatsApp, site } from "@/config/site";

const vantagens = [
  "Consultoria gratuita do começo ao fim",
  "Simulação nos principais bancos",
  "Atendimento digital e personalizado",
  "Acompanhamento até a entrega das chaves",
];

export default function Financiamento() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl bg-brand-soft px-6 py-10 sm:px-12 sm:py-12">
        {/* Listras decorativas */}
        <svg className="pointer-events-none absolute -bottom-6 -right-6 hidden h-56 w-56 md:block" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <pattern id="listras" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="7" height="18" fill="var(--color-brand)" opacity="0.9" />
            </pattern>
          </defs>
          <rect x="60" y="60" width="140" height="140" fill="url(#listras)" />
          <rect x="0" y="100" width="100" height="100" fill="var(--color-gold)" opacity="0.25" />
        </svg>

        <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand">
              <span className="h-0.5 w-6 bg-gold" /> Financiamento com {site.nome.split(" ")[0]}
            </p>
            <h2 className="mt-4 text-4xl font-medium tracking-tight text-ink sm:text-[44px]">Descomplique.</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              Eu cuido de todo o processo do seu financiamento: comparo as condições dos bancos, organizo a documentação e acompanho cada etapa para
              você conquistar seu imóvel sem dor de cabeça.
            </p>
            <a
              href={linkWhatsApp("Olá! Quero simular um financiamento imobiliário.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex rounded-lg bg-brand px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-brand-dark"
            >
              Simular financiamento
            </a>
          </div>

          <div className="md:pl-6">
            <ul className="space-y-4">
              {vantagens.map((v) => (
                <li key={v} className="flex items-start gap-3 text-[15px] text-ink">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  {v}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-2xl font-semibold leading-snug text-ink">
              Crédito <span className="text-brand">rápido</span>, fácil
              <br /> e <span className="font-script text-[30px] text-gold">seguro.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
