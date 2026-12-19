import { CircleDollarSign, ClipboardCheck, House, KeyRound } from "lucide-react";
import { linkWhatsApp } from "@/config/site";

const servicos = [
  { icone: House, titulo: "Anuncie seu imóvel", texto: "Divulgação profissional e atendimento dedicado para vender mais rápido.", msg: "Olá! Quero anunciar meu imóvel." },
  { icone: CircleDollarSign, titulo: "Financiamento", texto: "Conquiste seu imóvel com as melhores condições do mercado.", msg: "Olá! Quero simular um financiamento." },
  { icone: ClipboardCheck, titulo: "Avaliação do imóvel", texto: "Descubra quanto vale seu imóvel com uma análise de mercado.", msg: "Olá! Quero avaliar meu imóvel." },
  { icone: KeyRound, titulo: "Alugue seu imóvel", texto: "Encontro o inquilino ideal e cuido da documentação para você.", msg: "Olá! Quero colocar meu imóvel para alugar." },
];

// Silhueta de prédios ao fundo (duas camadas para dar profundidade)
const fundo = [70, 120, 95, 150, 80, 135, 105, 160, 90, 125, 75, 145, 110, 85, 140, 100, 130, 80, 155, 95];
const frente = [45, 85, 60, 110, 50, 95, 70, 120, 55, 90, 65, 105, 48, 100, 75, 115, 58, 88, 70, 98];

function Skyline() {
  const largura = 60;
  return (
    <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-52 w-full" viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {fundo.map((h, i) => (
        <rect key={`f${i}`} x={i * largura + 6} y={170 - h} width={largura - 12} height={h} fill="#f0f4f5" />
      ))}
      {frente.map((h, i) => (
        <rect key={`n${i}`} x={i * largura + 22} y={170 - h} width={largura - 18} height={h} fill="#e6edef" />
      ))}
    </svg>
  );
}

export default function Servicos() {
  return (
    <section className="relative overflow-hidden pb-40 pt-20">
      <Skyline />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-normal leading-snug text-ink sm:text-[26px]">
          Encontre a solução ideal para você
          <br />
          <strong className="font-semibold">com meus serviços.</strong>
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicos.map(({ icone: Icone, titulo, texto, msg }) => (
            <a
              key={titulo}
              href={linkWhatsApp(msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-white p-6 shadow-[0_4px_20px_rgba(15,40,50,0.08)] transition hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(15,40,50,0.14)]"
            >
              <Icone className="h-8 w-8 text-brand" strokeWidth={1.8} />
              <h3 className="mt-5 text-[15px] font-semibold text-ink group-hover:text-brand">{titulo}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{texto}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
