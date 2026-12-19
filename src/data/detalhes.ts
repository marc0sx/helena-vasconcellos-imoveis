// Monta todos os detalhes da página de um imóvel.
// O que não foi cadastrado no imóvel recebe um conteúdo padrão de EXEMPLO,
// para a página nunca ficar vazia. Com o painel administrativo, esses
// campos passam a vir preenchidos do banco de dados.

import { faixa, foto, imoveis, nomeEstagio, type Imovel, type Proximidade, type Unidade } from "./imoveis";

export type ImovelDetalhado = Required<Omit<Imovel, "condominio" | "iptu" | "previsaoEntrega" | "ativo" | "mapa" | "estado" | "video">> & {
  ativo?: boolean;
  video?: string;
  estado?: string;
  mapa?: Imovel["mapa"];
  condominio: number | null;
  iptu: number | null;
  previsaoEntrega: string | null;
  slug: string;
};

// ---------- Endereço da página: /imovel/nome-do-imovel-bairro-hv1001 ----------

export function slugify(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function slugImovel(i: Pick<Imovel, "nome" | "bairro" | "codigo">) {
  return `${slugify(`${i.nome} ${i.bairro}`)}-${i.codigo.toLowerCase()}`;
}

// Imóveis de exemplo têm página própria gerada na publicação (/imovel/nome-hv1001).
// Imóveis cadastrados depois, no painel, abrem pela página /imovel/ver?c=CÓDIGO.
export function linkImovel(i: Pick<Imovel, "codigo">) {
  const original = imoveis.find((x) => x.codigo === i.codigo);
  return original ? `/imovel/${slugImovel(original)}` : `/imovel/ver?c=${encodeURIComponent(i.codigo)}`;
}

export function buscarPorSlug(slug: string) {
  const codigo = slug.split("-").pop()?.toUpperCase();
  return imoveis.find((i) => i.codigo === codigo) ?? null;
}

// ---------- Conteúdo padrão ----------

const interiores = [
  "1560448204-e02f11c3d0e2",
  "1502672260266-1c1ef2d93688",
  "1600047509807-ba8f99d2cdde",
  "1493809842364-78817add7ffb",
  "1554995207-c18c203602cb",
  "1522708323590-d24dbb6b0267",
  "1600607687939-ce8a6c25118c",
  "1499916078039-922301b0eb9b",
  "1503174971373-b1f69850bded",
];
const cozinhas = ["1484154218962-a197022b5858", "1590725140246-20acdee442be"];
const quartos = ["1574873215043-44119461cb3b", "1502005229762-cf1b2da7c5d6"];
const areasDeLazer = ["1580041065738-e72023775cdc", "1599809275671-b5942cabc7a2", "1564013799919-ab600027ffc6"];

export const lazerApartamento = [
  "Piscina adulto e infantil",
  "Academia",
  "Salão de festas",
  "Espaço gourmet",
  "Churrasqueira",
  "Playground",
  "Brinquedoteca",
  "Coworking",
  "Lavanderia coletiva",
  "Bicicletário",
  "Pet place",
  "Portaria 24 horas",
];
export const lazerCasa = ["Piscina", "Churrasqueira", "Jardim", "Quintal", "Área gourmet", "Lavanderia", "Garagem coberta", "Sistema de segurança"];

// número estável a partir do código, para variar fotos e distâncias entre imóveis
function semente(codigo: string) {
  return [...codigo].reduce((s, c) => s + c.charCodeAt(0), 0);
}

function fotosPadrao(i: Imovel) {
  const s = semente(i.codigo);
  const pega = (lista: string[], n: number) => Array.from({ length: n }, (_, k) => lista[(s + k * 2) % lista.length]);
  return [i.imagem.replace("w=900", "w=1400"), ...pega(interiores, 3).map((id) => foto(id, 1400)), foto(cozinhas[s % 2], 1400), foto(quartos[s % 2], 1400), foto(areasDeLazer[s % 3], 1400)];
}

function unidadesPadrao(i: Imovel, suitesMax: number): Unidade[] {
  if (i.estagio === "pronto" || i.areaMin === i.areaMax) return [];
  const passos = Math.min(4, i.dormitoriosMax - i.dormitoriosMin + 2);
  return Array.from({ length: passos }, (_, k) => {
    const t = passos === 1 ? 0 : k / (passos - 1);
    const area = Math.round(i.areaMin + (i.areaMax - i.areaMin) * t);
    const dormitorios = Math.round(i.dormitoriosMin + (i.dormitoriosMax - i.dormitoriosMin) * t);
    const suites = Math.min(suitesMax, Math.max(0, dormitorios - 1));
    const preco = i.preco == null ? null : Math.round((i.preco * (area / i.areaMin)) / 1000) * 1000;
    return {
      nome: `${i.tipo === "Studio" ? "Studio" : i.tipo} ${area}m²`,
      area,
      dormitorios,
      suites,
      banheiros: Math.max(1, suites + (dormitorios > 1 ? 1 : 0)),
      vagas: Math.max(0, Math.min(i.vagas, dormitorios - 1)),
      preco,
    };
  });
}

function proximidadesPadrao(i: Imovel): Proximidade[] {
  const s = semente(i.codigo);
  const m = (base: number) => {
    const metros = base + ((s * 37) % 180);
    return metros >= 1000 ? `${(metros / 1000).toFixed(1).replace(".", ",")} km` : `${metros} m`;
  };
  return [
    { categoria: "Gastronomia", itens: [{ nome: "Padaria e cafeteria", distancia: m(90) }, { nome: "Restaurantes", distancia: m(160) }] },
    { categoria: "Educação", itens: [{ nome: "Escola de ensino fundamental", distancia: m(320) }, { nome: "Faculdade", distancia: m(900) }] },
    { categoria: "Saúde e bem-estar", itens: [{ nome: "Farmácia", distancia: m(120) }, { nome: "Hospital", distancia: m(1100) }] },
    { categoria: "Transporte", itens: [{ nome: "Ponto de ônibus", distancia: m(60) }, { nome: "Estação de metrô", distancia: m(650) }] },
  ];
}

function descricaoPadrao(i: Imovel, lazer: string[]) {
  const estagio =
    i.estagio === "pronto" ? "pronto para morar" : i.estagio === "em-obras" ? "em fase de obras" : "na planta, com condições especiais de lançamento";
  const dorms = `${faixa(i.dormitoriosMin, i.dormitoriosMax)} ${i.dormitoriosMax > 1 ? "dormitórios" : "dormitório"}`;
  const area = faixa(i.areaMin, i.areaMax, "m²");
  return [
    `${i.nome} é ${i.tipo === "Casa" || i.tipo === "Casa em condomínio" || i.tipo === "Cobertura" ? "uma" : "um"} ${i.tipo.toLowerCase()} ${estagio} em ${i.bairro}, ${i.cidade}, com ${i.areaMin === i.areaMax ? "" : "opções de "}${area} e ${dorms}.`,
    `Fica na ${i.endereco}, perto de comércios, serviços e transporte público, com acesso rápido às principais vias da região.`,
    `${i.tipo.startsWith("Casa") ? "O imóvel conta com" : "O condomínio oferece"} ${lazer.slice(0, 4).join(", ").toLowerCase()} e muito mais para o seu dia a dia.`,
    `Quer receber a tabela de valores, ver plantas ou agendar uma visita? Fale comigo pelo formulário ou pelo WhatsApp.`,
  ].join("\n\n");
}

export function detalhar(i: Imovel): ImovelDetalhado {
  const suitesMax = i.suitesMax ?? Math.max(0, i.dormitoriosMax - 1);
  const suitesMin = i.suitesMin ?? Math.max(0, i.dormitoriosMin - 1);
  const lazer = i.lazer ?? (i.tipo.startsWith("Casa") ? lazerCasa : lazerApartamento);
  return {
    ...i,
    slug: slugImovel(i),
    fotos: i.fotos && i.fotos.length > 0 ? i.fotos : fotosPadrao(i),
    suitesMin,
    suitesMax,
    banheirosMin: i.banheirosMin ?? Math.max(1, suitesMin + (i.dormitoriosMin > 1 ? 1 : 0)),
    banheirosMax: i.banheirosMax ?? Math.max(1, suitesMax + (i.dormitoriosMax > 1 ? 1 : 0)),
    lazer,
    unidades: i.unidades ?? unidadesPadrao(i, suitesMax),
    proximidades: i.proximidades ?? proximidadesPadrao(i),
    descricao: i.descricao ?? descricaoPadrao(i, lazer),
    condominio: i.condominio ?? null,
    iptu: i.iptu ?? null,
    previsaoEntrega: i.previsaoEntrega ?? null,
  };
}

export function textoEstagio(i: Imovel) {
  return i.finalidade === "aluguel" ? "Pronto para morar" : nomeEstagio[i.estagio];
}

// Imóveis parecidos: mesma finalidade, priorizando o mesmo bairro e tipo
export function semelhantes(i: Imovel, lista: Imovel[], quantidade = 8) {
  return lista
    .filter((o) => o.codigo !== i.codigo && o.finalidade === i.finalidade)
    .map((o) => ({ o, pontos: (o.bairro === i.bairro ? 2 : 0) + (o.tipo === i.tipo ? 1 : 0) + (o.estagio === i.estagio ? 1 : 0) }))
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, quantidade)
    .map((x) => x.o);
}
