import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import Logo, { Monograma } from "./Logo";
import { Facebook, Instagram, Linkedin, WhatsApp, Youtube } from "./IconesSociais";
import { linkWhatsApp, site } from "@/config/site";

const colunas = [
  {
    titulo: site.nome,
    links: [
      { rotulo: "Quem sou", href: "#" },
      { rotulo: "Fale comigo", href: linkWhatsApp() },
      { rotulo: "Meus imóveis favoritos", href: "/imoveis?favoritos=1" },
      { rotulo: "Termos e condições", href: "#" },
      { rotulo: "Política de privacidade", href: "#" },
    ],
  },
  {
    titulo: "Serviços",
    links: [
      { rotulo: "Venda seu imóvel", href: linkWhatsApp("Olá! Quero vender meu imóvel.") },
      { rotulo: "Alugue seu imóvel", href: linkWhatsApp("Olá! Quero alugar meu imóvel.") },
      { rotulo: "Financiamento", href: linkWhatsApp("Olá! Quero simular um financiamento.") },
      { rotulo: "Avaliação do imóvel", href: linkWhatsApp("Olá! Quero avaliar meu imóvel.") },
      { rotulo: "Lançamentos", href: "/imoveis?finalidade=venda&estagio=na-planta" },
    ],
  },
];

const redes = [
  { rotulo: "Instagram", href: site.redes.instagram, Icone: Instagram },
  { rotulo: "Facebook", href: site.redes.facebook, Icone: Facebook },
  { rotulo: "YouTube", href: site.redes.youtube, Icone: Youtube },
  { rotulo: "LinkedIn", href: site.redes.linkedin, Icone: Linkedin },
  { rotulo: "WhatsApp", href: linkWhatsApp(), Icone: WhatsApp },
];

function LinkRodape({ href, children }: { href: string; children: React.ReactNode }) {
  const externo = href.startsWith("http");
  const cls = "flex items-center gap-2.5 text-[13.5px] text-muted transition hover:text-brand";
  return externo ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer>
      {/* Faixa da marca */}
      <div className="relative h-14 bg-brand">
        <div className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 rounded-[18px] bg-white p-1.5 shadow-md">
          <Monograma className="h-11 w-11" />
        </div>
      </div>

      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 px-4 pb-12 pt-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <Logo empilhado />
          <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-muted">
            Atendimento próximo e transparente para você comprar, vender ou alugar seu imóvel com segurança.
          </p>
          <ul className="mt-5 space-y-2.5 text-[13.5px] text-muted">
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-brand" /> {site.telefone}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-brand" /> {site.email}
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-brand" /> {site.horario}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {site.endereco}
            </li>
          </ul>
        </div>

        {colunas.map((c) => (
          <div key={c.titulo}>
            <h3 className="mb-4 text-sm font-semibold text-ink">{c.titulo}</h3>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l.rotulo}>
                  <LinkRodape href={l.href}>{l.rotulo}</LinkRodape>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-4 text-sm font-semibold text-ink">Redes sociais</h3>
          <ul className="space-y-3">
            {redes.map(({ rotulo, href, Icone }) => (
              <li key={rotulo}>
                <LinkRodape href={href}>
                  <Icone className="h-4 w-4 text-brand" /> {rotulo}
                </LinkRodape>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-6 text-center text-xs leading-relaxed text-muted sm:px-6">
          © {new Date().getFullYear()} {site.nome} - {site.descricaoCurta} - {site.creci}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
