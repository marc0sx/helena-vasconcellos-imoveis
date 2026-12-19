// Imóveis de EXEMPLO da demonstração. Eles são o ponto de partida do painel:
// o que a Helena cadastra ou altera no /admin fica salvo no navegador
// (src/components/Dados.tsx). Com o Supabase, virão do banco de dados.

export type Finalidade = "venda" | "aluguel";
export type Estagio = "na-planta" | "em-obras" | "pronto";
export type Secao = "recem-lancados" | "lancamentos" | "breves-lancamentos" | "destaques";

export type Imovel = {
  codigo: string;
  nome: string;
  tipo: "Apartamento" | "Casa" | "Casa em condomínio" | "Cobertura" | "Studio";
  finalidade: Finalidade;
  estagio: Estagio;
  secao: Secao | null;
  areaMin: number;
  areaMax: number;
  dormitoriosMin: number;
  dormitoriosMax: number;
  vagas: number;
  preco: number | null; // venda: "a partir de"; aluguel: valor mensal
  endereco: string;
  bairro: string;
  cidade: string;
  estado?: string; // sigla (SP, PB…). Imóveis antigos sem estado são de SP
  imagem: string; // foto de capa
  ativo?: boolean; // false = oculto do site (ex.: vendido). Padrão: publicado
  video?: string; // código do vídeo no YouTube
  mapa?: { lat: number; lng: number } | null; // ponto ajustado no painel; sem ele, o mapa usa o endereço

  // Detalhes da página do imóvel. São opcionais: o que ficar vazio
  // é preenchido com textos e listas padrão (ver src/data/detalhes.ts).
  descricao?: string;
  fotos?: string[];
  suitesMin?: number;
  suitesMax?: number;
  banheirosMin?: number;
  banheirosMax?: number;
  lazer?: string[];
  unidades?: Unidade[];
  proximidades?: Proximidade[];
  condominio?: number | null;
  iptu?: number | null;
  previsaoEntrega?: string | null;
};

export type Unidade = {
  nome: string;
  area: number;
  dormitorios: number;
  suites: number;
  banheiros: number;
  vagas: number;
  preco: number | null;
};

export type Proximidade = {
  categoria: "Gastronomia" | "Educação" | "Saúde e bem-estar" | "Lazer" | "Transporte" | "Compras";
  itens: { nome: string; distancia: string }[];
};

export const foto = (id: string, largura = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${largura}&q=75`;

export const imoveis: Imovel[] = [
  // Recém-lançados
  {
    codigo: "HV1001", nome: "Residencial Jardim das Acácias", tipo: "Apartamento", finalidade: "venda",
    estagio: "na-planta", secao: "recem-lancados", areaMin: 38, areaMax: 112, dormitoriosMin: 1, dormitoriosMax: 3, vagas: 2,
    preco: 520000, endereco: "Rua das Acácias, 120", bairro: "Pinheiros", cidade: "São Paulo", imagem: foto("1545324418-cc1a3fa10c00"), condominio: null, iptu: null, previsaoEntrega: "Dezembro de 2028",
  },
  {
    codigo: "HV1002", nome: "Vista Parque Residence", tipo: "Apartamento", finalidade: "venda",
    estagio: "na-planta", secao: "recem-lancados", areaMin: 64, areaMax: 168, dormitoriosMin: 2, dormitoriosMax: 4, vagas: 3,
    preco: 890000, endereco: "Av. das Palmeiras, 455", bairro: "Perdizes", cidade: "São Paulo", imagem: foto("1574958269340-fa927503f3dd"), previsaoEntrega: "Junho de 2029",
  },
  {
    codigo: "HV1003", nome: "Aurora Tatuapé", tipo: "Apartamento", finalidade: "venda",
    estagio: "na-planta", secao: "recem-lancados", areaMin: 29, areaMax: 86, dormitoriosMin: 1, dormitoriosMax: 3, vagas: 1,
    preco: 389000, endereco: "Rua Serra Azul, 1.210", bairro: "Tatuapé", cidade: "São Paulo", imagem: foto("1460317442991-0ec209397118"),
  },
  {
    codigo: "HV1004", nome: "Essenza Vila Mariana", tipo: "Studio", finalidade: "venda",
    estagio: "na-planta", secao: "recem-lancados", areaMin: 24, areaMax: 58, dormitoriosMin: 1, dormitoriosMax: 2, vagas: 1,
    preco: 345000, endereco: "Rua Domingos de Morais, 2.050", bairro: "Vila Mariana", cidade: "São Paulo", imagem: foto("1567684014761-b65e2e59b9eb"),
  },
  {
    codigo: "HV1005", nome: "Lumière Moema", tipo: "Apartamento", finalidade: "venda",
    estagio: "na-planta", secao: "recem-lancados", areaMin: 72, areaMax: 190, dormitoriosMin: 2, dormitoriosMax: 4, vagas: 3,
    preco: 1290000, endereco: "Alameda dos Jurupis, 830", bairro: "Moema", cidade: "São Paulo", imagem: foto("1515263487990-61b07816b324"),
  },

  // Lançamentos
  {
    codigo: "HV2001", nome: "Alto da Boa Vista Prime", tipo: "Apartamento", finalidade: "venda",
    estagio: "em-obras", secao: "lancamentos", areaMin: 56, areaMax: 243, dormitoriosMin: 2, dormitoriosMax: 4, vagas: 4,
    preco: 980000, endereco: "Rua Cel. Mendes, 151", bairro: "Santo Amaro", cidade: "São Paulo", imagem: foto("1594484208280-efa00f96fc21"), previsaoEntrega: "Março de 2027",
  },
  {
    codigo: "HV2002", nome: "Design Jardins", tipo: "Apartamento", finalidade: "venda",
    estagio: "em-obras", secao: "lancamentos", areaMin: 18, areaMax: 140, dormitoriosMin: 1, dormitoriosMax: 3, vagas: 2,
    preco: 610000, endereco: "Rua Oscar Freire, 980", bairro: "Jardim Paulista", cidade: "São Paulo", imagem: foto("1574362848149-11496d93a7c7"),
  },
  {
    codigo: "HV2003", nome: "Sports Home Vila Sônia", tipo: "Apartamento", finalidade: "venda",
    estagio: "em-obras", secao: "lancamentos", areaMin: 25, areaMax: 63, dormitoriosMin: 1, dormitoriosMax: 2, vagas: 1,
    preco: 299000, endereco: "Rua Pirajussara, 238", bairro: "Vila Sônia", cidade: "São Paulo", imagem: foto("1486406146926-c627a92ad1ab"),
  },
  {
    codigo: "HV2004", nome: "Alameda Ipês", tipo: "Apartamento", finalidade: "venda",
    estagio: "em-obras", secao: "lancamentos", areaMin: 30, areaMax: 154, dormitoriosMin: 1, dormitoriosMax: 3, vagas: 2,
    preco: 470000, endereco: "Rua dos Ipês, 856", bairro: "Moema", cidade: "São Paulo", imagem: foto("1582407947304-fd86f028f716"),
  },
  {
    codigo: "HV2005", nome: "Reserva Campo Belo", tipo: "Cobertura", finalidade: "venda",
    estagio: "em-obras", secao: "lancamentos", areaMin: 120, areaMax: 310, dormitoriosMin: 3, dormitoriosMax: 4, vagas: 4,
    preco: 2150000, endereco: "Rua Vieira de Morais, 1.400", bairro: "Campo Belo", cidade: "São Paulo", imagem: foto("1600596542815-ffad4c1539a9"), previsaoEntrega: "Agosto de 2027",
  },

  // Breves lançamentos
  {
    codigo: "HV3001", nome: "Aléia Jardim América", tipo: "Apartamento", finalidade: "venda",
    estagio: "na-planta", secao: "breves-lancamentos", areaMin: 35, areaMax: 213, dormitoriosMin: 1, dormitoriosMax: 4, vagas: 3,
    preco: null, endereco: "Rua Padre Manuel, 498", bairro: "Jardim América", cidade: "São Paulo", imagem: foto("1580041065738-e72023775cdc"),
  },
  {
    codigo: "HV3002", nome: "Next Pinheiros", tipo: "Studio", finalidade: "venda",
    estagio: "na-planta", secao: "breves-lancamentos", areaMin: 20, areaMax: 49, dormitoriosMin: 1, dormitoriosMax: 2, vagas: 1,
    preco: null, endereco: "Rua Mourato Coelho, 69", bairro: "Pinheiros", cidade: "São Paulo", imagem: foto("1554469384-e58fac16e23a"),
  },
  {
    codigo: "HV3003", nome: "Estação Brooklin", tipo: "Apartamento", finalidade: "venda",
    estagio: "na-planta", secao: "breves-lancamentos", areaMin: 20, areaMax: 46, dormitoriosMin: 1, dormitoriosMax: 2, vagas: 1,
    preco: null, endereco: "Rua Crisantemos, 90", bairro: "Brooklin", cidade: "São Paulo", imagem: foto("1551038247-3d9af20df552"),
  },
  {
    codigo: "HV3004", nome: "Pátria Santana", tipo: "Apartamento", finalidade: "venda",
    estagio: "na-planta", secao: "breves-lancamentos", areaMin: 24, areaMax: 47, dormitoriosMin: 1, dormitoriosMax: 2, vagas: 1,
    preco: null, endereco: "Rua Voluntários da Pátria, 455", bairro: "Santana", cidade: "São Paulo", imagem: foto("1479839672679-a46483c0e7c8"),
  },

  // Prontos para morar / aluguel
  {
    codigo: "HV4001", nome: "Casa com piscina no Morumbi", tipo: "Casa em condomínio", finalidade: "venda",
    estagio: "pronto", secao: "destaques", areaMin: 380, areaMax: 380, dormitoriosMin: 4, dormitoriosMax: 4, vagas: 4,
    preco: 3200000, endereco: "Rua Jardim Ivone, 75", bairro: "Morumbi", cidade: "São Paulo", imagem: foto("1613490493576-7fde63acd811"), condominio: 2100, iptu: 980,
  },
  {
    codigo: "HV4002", nome: "Sobrado no Alto de Pinheiros", tipo: "Casa", finalidade: "venda",
    estagio: "pronto", secao: "destaques", areaMin: 240, areaMax: 240, dormitoriosMin: 3, dormitoriosMax: 3, vagas: 3,
    preco: 2450000, endereco: "Rua Desembargador Ferreira, 310", bairro: "Alto de Pinheiros", cidade: "São Paulo", imagem: foto("1600585154340-be6161a56a0c"), iptu: 640,
  },
  {
    codigo: "HV4003", nome: "Casa térrea com piscina no Butantã", tipo: "Casa", finalidade: "venda",
    estagio: "pronto", secao: "destaques", areaMin: 210, areaMax: 210, dormitoriosMin: 3, dormitoriosMax: 3, vagas: 2,
    preco: 1680000, endereco: "Rua Camargo, 640", bairro: "Butantã", cidade: "São Paulo", imagem: foto("1564013799919-ab600027ffc6"),
  },
  {
    codigo: "HV4004", nome: "Apartamento reformado em Moema", tipo: "Apartamento", finalidade: "venda",
    estagio: "pronto", secao: "destaques", areaMin: 96, areaMax: 96, dormitoriosMin: 3, dormitoriosMax: 3, vagas: 2,
    preco: 1150000, endereco: "Av. Ibirapuera, 2.900", bairro: "Moema", cidade: "São Paulo", imagem: foto("1600607687939-ce8a6c25118c"), condominio: 1250, iptu: 360,
  },
  {
    codigo: "HV5001", nome: "Apartamento mobiliado em Pinheiros", tipo: "Apartamento", finalidade: "aluguel",
    estagio: "pronto", secao: null, areaMin: 68, areaMax: 68, dormitoriosMin: 2, dormitoriosMax: 2, vagas: 1,
    preco: 5800, endereco: "Rua Fradique Coutinho, 1.020", bairro: "Pinheiros", cidade: "São Paulo", imagem: foto("1522708323590-d24dbb6b0267"), condominio: 850, iptu: 120,
  },
  {
    codigo: "HV5002", nome: "Studio próximo ao metrô", tipo: "Studio", finalidade: "aluguel",
    estagio: "pronto", secao: null, areaMin: 32, areaMax: 32, dormitoriosMin: 1, dormitoriosMax: 1, vagas: 0,
    preco: 2900, endereco: "Rua Vergueiro, 3.400", bairro: "Vila Mariana", cidade: "São Paulo", imagem: foto("1502672260266-1c1ef2d93688"), condominio: 520, iptu: 65,
  },
  {
    codigo: "HV5003", nome: "Casa térrea com quintal", tipo: "Casa", finalidade: "aluguel",
    estagio: "pronto", secao: null, areaMin: 150, areaMax: 150, dormitoriosMin: 3, dormitoriosMax: 3, vagas: 2,
    preco: 7500, endereco: "Rua Alvorada, 512", bairro: "Brooklin", cidade: "São Paulo", imagem: foto("1568605114967-8130f3a36994"), iptu: 210,
  },
];

export const nomeSecao: Record<Secao, string> = {
  "recem-lancados": "Recém-Lançados",
  lancamentos: "Lançamentos",
  "breves-lancamentos": "Breves Lançamentos",
  destaques: "Prontos para morar",
};

export const tiposImovel: Imovel["tipo"][] = ["Apartamento", "Casa", "Casa em condomínio", "Cobertura", "Studio"];

// Casas e imóveis para alugar são uma unidade só: têm medidas e preço exatos.
// Apartamentos, coberturas e studios à venda costumam ser empreendimentos
// com várias plantas, então usam faixas ("2 a 3 dorms") e "A partir de".
// Um apartamento pronto com medidas exatas (ex.: revenda) também é uma unidade só.
type BaseUnico = Pick<Imovel, "tipo" | "finalidade"> & Partial<Pick<Imovel, "estagio" | "areaMin" | "areaMax" | "dormitoriosMin" | "dormitoriosMax">>;

export function unicoPeloTipo(i: Pick<Imovel, "tipo" | "finalidade">) {
  return i.finalidade === "aluguel" || i.tipo === "Casa" || i.tipo === "Casa em condomínio";
}

export function ehUnico(i: BaseUnico) {
  const medidasExatas = i.estagio === "pronto" && i.areaMin === i.areaMax && i.dormitoriosMin === i.dormitoriosMax;
  return unicoPeloTipo(i) || medidasExatas;
}

export function rotuloPreco(i: BaseUnico) {
  if (i.finalidade === "aluguel") return "Aluguel";
  return ehUnico(i) ? "Valor de venda" : "A partir de";
}

export function formatarPreco(i: Imovel) {
  if (i.preco == null) return null;
  const valor = i.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  if (i.finalidade === "aluguel") return `${valor}/mês`;
  return ehUnico(i) ? valor : `A partir de ${valor}`;
}

export function faixa(min: number, max: number, sufixo = "") {
  return min === max ? `${min}${sufixo}` : `${min} a ${max}${sufixo}`;
}

export const nomeEstagio: Record<Estagio, string> = {
  "na-planta": "Na planta",
  "em-obras": "Em obras",
  pronto: "Pronto para morar",
};

// Artigos do bloco "Explore" (depois também virão do painel)
export const artigos = [
  { titulo: "Imóvel na planta: como funciona o pagamento de um lançamento?", categoria: "Lançamentos", imagem: foto("1554224155-6726b3ff858f"), alto: true },
  { titulo: "Guia para vender seu imóvel: confira os primeiros passos", categoria: "Mercado imobiliário", imagem: foto("1560518883-ce09059eeffa"), alto: false },
  { titulo: "Pensando em alugar um imóvel? Tire as principais dúvidas", categoria: "Aluguel", imagem: foto("1450101499163-c8848c66ca85"), alto: false },
  { titulo: "Consórcio ou financiamento: qual o melhor para comprar seu imóvel?", categoria: "Financiamento", imagem: foto("1600880292203-757bb62b4baf"), alto: true },
  { titulo: "Documentação: o que conferir antes de fechar negócio", categoria: "Compra segura", imagem: foto("1556761175-5973dc0f32e7"), alto: false },
  { titulo: "Como escolher o bairro ideal para sua família", categoria: "Dicas", imagem: foto("1555636222-cae831e670b3"), alto: false },
];
