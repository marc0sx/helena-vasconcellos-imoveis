import Link from "next/link";
import { site } from "@/config/site";

// Links de busca rápida. Troque os bairros pelos que você mais atende.
const bairros = ["Pinheiros", "Vila Mariana", "Moema", "Perdizes", "Tatuapé", "Brooklin", "Santana", "Jardim Paulista"];

const q = (p: Record<string, string>) => `/imoveis?${new URLSearchParams(p).toString()}`;

const grupos = [
  {
    titulo: `Imóveis à venda em ${site.cidadePrincipal}`,
    links: [
      { rotulo: "Imóveis na planta", href: q({ finalidade: "venda", estagio: "na-planta" }) },
      { rotulo: "Imóveis prontos para morar", href: q({ finalidade: "venda", estagio: "pronto" }) },
      { rotulo: "Apartamentos à venda", href: q({ finalidade: "venda", tipo: "Apartamento" }) },
      { rotulo: "Casas à venda", href: q({ finalidade: "venda", tipo: "Casa" }) },
      { rotulo: "Coberturas à venda", href: q({ finalidade: "venda", tipo: "Cobertura" }) },
      { rotulo: "Studios à venda", href: q({ finalidade: "venda", tipo: "Studio" }) },
    ],
  },
  {
    titulo: `Imóveis para alugar em ${site.cidadePrincipal}`,
    links: [
      { rotulo: "Todos os imóveis para alugar", href: q({ finalidade: "aluguel" }) },
      { rotulo: "Apartamentos para alugar", href: q({ finalidade: "aluguel", tipo: "Apartamento" }) },
      { rotulo: "Casas para alugar", href: q({ finalidade: "aluguel", tipo: "Casa" }) },
      { rotulo: "Studios para alugar", href: q({ finalidade: "aluguel", tipo: "Studio" }) },
    ],
  },
  {
    titulo: "Venda por bairro",
    links: bairros.map((b) => ({ rotulo: `${b}, ${site.cidadePrincipal}`, href: q({ finalidade: "venda", q: b }) })),
  },
  {
    titulo: "Aluguel por bairro",
    links: bairros.map((b) => ({ rotulo: `${b}, ${site.cidadePrincipal}`, href: q({ finalidade: "aluguel", q: b }) })),
  },
];

export default function Regioes() {
  return (
    <section className="mt-24 bg-[#f5f8f9] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-normal tracking-tight text-ink sm:text-[26px]">Encontre o imóvel certo na região que você procura</h2>
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {grupos.map((g) => (
            <div key={g.titulo}>
              <h3 className="mb-4 text-[15px] font-semibold text-ink">{g.titulo}</h3>
              <ul className="space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.rotulo}>
                    <Link href={l.href} className="block truncate text-[13.5px] text-muted transition hover:text-brand">
                      {l.rotulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
