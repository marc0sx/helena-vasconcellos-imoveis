import Image from "next/image";
import Carrossel from "./Carrossel";
import { artigos } from "@/data/imoveis";
import { site } from "@/config/site";

type Artigo = (typeof artigos)[number];

function agruparEmColunas(lista: Artigo[]) {
  const colunas: Artigo[][] = [];
  let i = 0;
  while (i < lista.length) {
    if (lista[i].alto || i + 1 >= lista.length || lista[i + 1].alto) {
      colunas.push([lista[i]]);
      i += 1;
    } else {
      colunas.push([lista[i], lista[i + 1]]);
      i += 2;
    }
  }
  return colunas;
}

function CardArtigo({ artigo }: { artigo: Artigo }) {
  return (
    <article className="relative flex-1 overflow-hidden rounded-xl bg-brand-dark">
      <Image src={artigo.imagem} alt="" fill sizes="(min-width: 1024px) 360px, 280px" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-gold">{artigo.categoria}</p>
        <h3 className="mt-1.5 text-[17px] font-medium leading-snug text-white">{artigo.titulo}</h3>
      </div>
    </article>
  );
}

export default function Explore() {
  const colunas = agruparEmColunas(artigos);
  return (
    <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
      <h2 className="text-4xl font-light tracking-tight text-ink sm:text-[44px]">Explore com a {site.nome.split(" ")[0]}</h2>
      <p className="mt-2 text-[14px] text-muted">Conteúdos que simplificam sua jornada de compra, venda ou locação de imóveis.</p>
      <div className="relative mb-8 mt-6 h-px bg-line">
        <span className="absolute left-0 top-0 h-0.5 w-16 -translate-y-px bg-ink" />
      </div>
      <Carrossel rotulo="Conteúdos">
        {colunas.map((col, idx) => (
          <div key={idx} className="flex h-[420px] w-[280px] shrink-0 snap-start flex-col gap-4 sm:w-[calc((100%-2*1.25rem)/3)]">
            {col.map((a) => (
              <CardArtigo key={a.titulo} artigo={a} />
            ))}
          </div>
        ))}
      </Carrossel>
    </section>
  );
}
