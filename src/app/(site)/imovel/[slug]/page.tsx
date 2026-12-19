import type { Metadata } from "next";
import DetalheImovel from "@/components/imovel/DetalheImovel";
import { buscarPorSlug, detalhar, slugImovel } from "@/data/detalhes";
import { imoveis } from "@/data/imoveis";
import { site } from "@/config/site";

type Params = { params: Promise<{ slug: string }> };

// Gera uma página para cada imóvel de exemplo. Imóveis cadastrados no painel
// abrem por /imovel/ver?c=CÓDIGO (o site é estático, sem servidor).
export const dynamicParams = false;

export function generateStaticParams() {
  return imoveis.map((i) => ({ slug: slugImovel(i) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const base = buscarPorSlug(slug);
  if (!base) return { title: `Imóvel não encontrado | ${site.nome}` };
  const i = detalhar(base);
  return {
    title: `${i.nome} - ${i.bairro}, ${i.cidade} | ${site.nome}`,
    description: i.descricao.split("\n\n")[0],
    openGraph: { images: [i.imagem] },
  };
}

export default async function PaginaImovel({ params }: Params) {
  const { slug } = await params;
  const codigo = buscarPorSlug(slug)?.codigo ?? slug.split("-").pop() ?? "";
  return <DetalheImovel codigo={codigo} />;
}
