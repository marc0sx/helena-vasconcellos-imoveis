// Dados iniciais da DEMONSTRAÇÃO (contatos recebidos e fotos do banner).
// Os nomes e telefones são fictícios.

import { imoveis, type Imovel } from "./imoveis";

export type StatusLead = "novo" | "em-atendimento" | "concluido";

export type Lead = {
  id: string;
  recebidoEm: string; // data e hora (ISO)
  tipo: "contato" | "visita";
  nome: string;
  celular: string;
  email?: string;
  imovelCodigo: string;
  imovelNome: string;
  dataVisita?: string; // AAAA-MM-DD
  periodo?: string;
  status: StatusLead;
  anotacao?: string;
};

export type FotoBanner = { src: string; alt: string };

export type Estado = {
  versao: number;
  imoveis: Imovel[];
  leads: Lead[];
  banner: FotoBanner[];
};

export const VERSAO_DADOS = 1;

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`;

export const bannerInicial: FotoBanner[] = [
  { src: unsplash("1600585154340-be6161a56a0c"), alt: "Casa moderna iluminada ao entardecer" },
  { src: unsplash("1613490493576-7fde63acd811"), alt: "Casa de alto padrão com piscina" },
  { src: unsplash("1600607687939-ce8a6c25118c"), alt: "Sala de estar ampla e iluminada" },
  { src: unsplash("1594484208280-efa00f96fc21"), alt: "Condomínio de apartamentos com piscina ao anoitecer" },
  { src: unsplash("1600596542815-ffad4c1539a9"), alt: "Casa contemporânea com piscina" },
];

// datas relativas a "agora", para a demonstração sempre parecer recente
function haHoras(horas: number) {
  return new Date(Date.now() - horas * 3600_000).toISOString();
}
function daquiDias(dias: number) {
  return new Date(Date.now() + dias * 86400_000).toISOString().slice(0, 10);
}

function leadsIniciais(): Lead[] {
  const nomeDe = (codigo: string) => imoveis.find((i) => i.codigo === codigo)?.nome ?? codigo;
  const base: Omit<Lead, "id" | "imovelNome">[] = [
    { recebidoEm: haHoras(1.5), tipo: "visita", nome: "Mariana Albuquerque", celular: "(11) 98765-4321", imovelCodigo: "HV1001", dataVisita: daquiDias(2), periodo: "Manhã", status: "novo" },
    { recebidoEm: haHoras(4), tipo: "contato", nome: "Rafael Monteiro", celular: "(11) 99812-3344", email: "rafael.monteiro@exemplo.com", imovelCodigo: "HV4001", status: "novo" },
    { recebidoEm: haHoras(9), tipo: "contato", nome: "Juliana Prado", celular: "(11) 97654-1122", imovelCodigo: "HV5001", status: "novo" },
    { recebidoEm: haHoras(26), tipo: "visita", nome: "Carlos e Ana Ribeiro", celular: "(11) 96543-7788", email: "ribeiro.familia@exemplo.com", imovelCodigo: "HV2005", dataVisita: daquiDias(4), periodo: "Tarde", status: "em-atendimento", anotacao: "Querem 3 suítes e varanda gourmet. Enviar tabela de preços." },
    { recebidoEm: haHoras(50), tipo: "contato", nome: "Beatriz Nogueira", celular: "(11) 95432-6655", imovelCodigo: "HV1004", status: "em-atendimento", anotacao: "Investidora, procura studio para alugar." },
    { recebidoEm: haHoras(98), tipo: "visita", nome: "Thiago Fernandes", celular: "(11) 94321-9900", imovelCodigo: "HV4002", dataVisita: daquiDias(-2), periodo: "Noite", status: "concluido", anotacao: "Visitou, gostou. Vai fazer proposta." },
    { recebidoEm: haHoras(140), tipo: "contato", nome: "Larissa Campos", celular: "(11) 93210-4455", email: "larissa.campos@exemplo.com", imovelCodigo: "HV1002", status: "concluido" },
  ];
  return base.map((l, n) => ({ ...l, id: `demo-${n + 1}`, imovelNome: nomeDe(l.imovelCodigo) }));
}

export function estadoInicial(): Estado {
  return {
    versao: VERSAO_DADOS,
    imoveis: imoveis.map((i) => ({ ...i, ativo: true })),
    leads: leadsIniciais(),
    banner: bannerInicial,
  };
}
