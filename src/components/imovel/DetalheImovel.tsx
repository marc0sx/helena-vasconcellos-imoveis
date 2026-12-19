"use client";

import Link from "next/link";
import {
  Bath,
  BedDouble,
  BedSingle,
  Car,
  Check,
  ChevronRight,
  DraftingCompass,
  GraduationCap,
  HardHat,
  HeartPulse,
  MapPin,
  Ruler,
  Store,
  TrainFront,
  Trees,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import Galeria from "./Galeria";
import Contato from "./Contato";
import Expansivel from "./Expansivel";
import AcoesTitulo from "./AcoesTitulo";
import SecaoImoveis from "../SecaoImoveis";
import { useDados } from "../Dados";
import { WhatsApp } from "../IconesSociais";
import { detalhar, linkImovel, semelhantes, textoEstagio } from "@/data/detalhes";
import { ehUnico, faixa, rotuloPreco, type Proximidade } from "@/data/imoveis";
import { linkWhatsApp } from "@/config/site";
import { embedYoutube } from "@/lib/youtube";

const iconeCategoria: Record<Proximidade["categoria"], LucideIcon> = {
  Gastronomia: UtensilsCrossed,
  Educação: GraduationCap,
  "Saúde e bem-estar": HeartPulse,
  Lazer: Trees,
  Transporte: TrainFront,
  Compras: Store,
};

const plural: Record<string, string> = {
  Apartamento: "Apartamentos",
  Casa: "Casas",
  "Casa em condomínio": "Casas em condomínio",
  Cobertura: "Coberturas",
  Studio: "Studios",
};

const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function Titulo({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-xl font-semibold tracking-tight text-ink">{children}</h2>;
}

export default function DetalheImovel({ codigo }: { codigo: string }) {
  const { imoveis, carregado } = useDados();
  const base = imoveis.find((x) => x.codigo === codigo.toUpperCase());
  if (!base || base.ativo === false) return <Indisponivel carregando={!carregado} />;
  const i = detalhar(base);

  const enderecoCompleto = [i.endereco, `${i.bairro}, ${i.cidade}`, i.estado].filter(Boolean).join(" - ");
  // Se a corretora ajustou o ponto no painel, o mapa usa as coordenadas; senão, o endereço
  const busca = i.mapa ? `${i.mapa.lat},${i.mapa.lng}` : enderecoCompleto;
  const linkMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busca)}`;
  const mapaEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(busca)}&z=${i.mapa ? 16 : 15}&output=embed`;
  const unico = ehUnico(i);
  const finalidadeTexto = i.finalidade === "aluguel" ? "para alugar" : "à venda";

  const ficha: { icone: LucideIcon; rotulo: string; valor: string }[] = [
    { icone: Ruler, rotulo: "Área", valor: faixa(i.areaMin, i.areaMax, "m²").replace(" a ", " - ") },
    { icone: HardHat, rotulo: "Estágio", valor: textoEstagio(i) },
    { icone: BedDouble, rotulo: "Dormitórios", valor: faixa(i.dormitoriosMin, i.dormitoriosMax).replace(" a ", " - ") },
    { icone: BedSingle, rotulo: "Suítes", valor: faixa(i.suitesMin, i.suitesMax).replace(" a ", " - ") },
    { icone: Bath, rotulo: "Banheiros", valor: faixa(i.banheirosMin, i.banheirosMax).replace(" a ", " - ") },
    { icone: Car, rotulo: "Vagas", valor: i.vagas === 0 ? "Sem vaga" : i.areaMin === i.areaMax ? String(i.vagas) : `até ${i.vagas}` },
  ];

  const propsContato = {
    nome: i.nome,
    codigo: i.codigo,
    finalidade: i.finalidade,
    rotuloPreco: rotuloPreco(i),
    preco: i.preco,
    condominio: i.condominio,
    iptu: i.iptu,
  };

  const publicos = imoveis.filter((o) => o.ativo !== false);
  const outrosBairros = [...new Set(publicos.map((o) => o.bairro))].filter((b) => b !== i.bairro).slice(0, 6);
  const outrosLancamentos = publicos.filter((o) => o.codigo !== i.codigo && o.estagio !== "pronto").slice(0, 6);
  const q = (p: Record<string, string>) => `/imoveis?${new URLSearchParams(p).toString()}`;

  return (
    <div className="pb-24 lg:pb-0">
      <Galeria fotos={i.fotos} nome={i.nome} linkMapa={linkMapa} temVideo={!!i.video} />

      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-4 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Coluna principal */}
        <div className="min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="mb-2 flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">{textoEstagio(i)}</span>
                <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#8a6a2c]">
                  {i.tipo} {finalidadeTexto}
                </span>
              </div>
              <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px]">{i.nome}</h1>
              <p className="mt-1 text-lg font-medium text-brand">
                {i.bairro} - {i.cidade}
              </p>
              <p className="mt-1 flex items-start gap-1.5 text-sm text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {enderecoCompleto}
              </p>
            </div>
            <AcoesTitulo codigo={i.codigo} nome={i.nome} />
          </div>

          {/* Ficha */}
          <ul className="mt-6 grid grid-cols-3 gap-y-5 border-y border-line py-5 sm:grid-cols-6">
            {ficha.map(({ icone: Icone, rotulo, valor }) => (
              <li key={rotulo} className="px-1">
                <p className="flex items-center gap-1.5 text-[13px] text-muted">
                  <Icone className="h-4 w-4 text-brand" /> {rotulo}
                </p>
                <p className="mt-1 text-[15px] font-semibold text-ink">{valor}</p>
              </li>
            ))}
          </ul>

          {/* Formulário no celular */}
          <div id="contato" className="mt-8 scroll-mt-24 lg:hidden">
            <Contato idBase="contato-mobile" {...propsContato} />
          </div>

          <section className="mt-10">
            <Titulo>Sobre o imóvel</Titulo>
            <Expansivel alturaFechada={140}>
              <div className="space-y-3 text-[15px] leading-relaxed text-muted">
                {i.descricao.split("\n\n").map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {i.previsaoEntrega && (
                  <p>
                    <strong className="font-semibold text-ink">Previsão de entrega:</strong> {i.previsaoEntrega}
                  </p>
                )}
              </div>
            </Expansivel>
          </section>

          {i.video && (
            <section id="video" className="mt-10 scroll-mt-24 border-t border-line pt-10">
              <Titulo>Vídeo</Titulo>
              <div className="aspect-video overflow-hidden rounded-xl bg-ink">
                <iframe
                  src={embedYoutube(i.video)}
                  title={`Vídeo - ${i.nome}`}
                  className="h-full w-full"
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            </section>
          )}

          <section className="mt-10 border-t border-line pt-10">
            <Titulo>{i.tipo.startsWith("Casa") ? "Características do imóvel" : "Instalações do condomínio"}</Titulo>
            <Expansivel alturaFechada={i.lazer.length > 8 ? 130 : 600}>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {i.lazer.map((l) => (
                  <li key={l} className="flex items-center gap-2.5 text-[15px] text-ink">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {l}
                  </li>
                ))}
              </ul>
            </Expansivel>
          </section>

          {!unico && i.unidades.length > 0 && (
            <section className="mt-10 border-t border-line pt-10">
              <Titulo>Tipos de unidades</Titulo>
              <ul className="space-y-3">
                {i.unidades.map((u) => (
                  <li key={u.nome} className="flex flex-col gap-4 rounded-xl border border-line p-4 sm:flex-row sm:items-center">
                    <div className="flex h-28 w-full shrink-0 flex-col items-center justify-center gap-1 rounded-lg bg-brand-soft text-brand sm:w-36">
                      <DraftingCompass className="h-8 w-8" strokeWidth={1.5} />
                      <span className="text-[11px] text-muted">Planta em breve</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-lg font-medium text-ink">{u.nome}</p>
                      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-muted">
                        <span className="flex items-center gap-1.5">
                          <BedDouble className="h-4 w-4 text-brand" /> {u.dormitorios} {u.dormitorios > 1 ? "dormitórios" : "dormitório"}
                        </span>
                        {u.suites > 0 && (
                          <span className="flex items-center gap-1.5">
                            <BedSingle className="h-4 w-4 text-brand" /> {u.suites} {u.suites > 1 ? "suítes" : "suíte"}
                          </span>
                        )}
                        <span className="flex items-center gap-1.5">
                          <Bath className="h-4 w-4 text-brand" /> {u.banheiros} {u.banheiros > 1 ? "banheiros" : "banheiro"}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Car className="h-4 w-4 text-brand" /> {u.vagas === 0 ? "Sem vaga" : `${u.vagas} ${u.vagas > 1 ? "vagas" : "vaga"}`}
                        </span>
                      </div>
                    </div>
                    <div className="sm:text-right">
                      {u.preco != null ? (
                        <>
                          <p className="text-[12px] text-muted">A partir de</p>
                          <p className="text-base font-semibold text-brand">{reais(u.preco)}</p>
                        </>
                      ) : (
                        <p className="text-sm font-medium text-brand">Sob consulta</p>
                      )}
                      <a
                        href={linkWhatsApp(`Olá! Quero saber mais sobre a unidade ${u.nome} do ${i.nome} (código ${i.codigo}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-[13px] font-semibold text-brand underline-offset-4 hover:underline"
                      >
                        Quero esta unidade
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-gold-soft px-6 py-5 sm:flex-row sm:items-center">
            <p className="font-medium text-ink">Quer vender ou alugar o seu imóvel? Anuncie comigo.</p>
            <a
              href={linkWhatsApp("Olá! Quero anunciar meu imóvel com você.")}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-lg border border-brand px-5 py-2 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
            >
              Anunciar imóvel
            </a>
          </div>

          <section className="mt-10 border-t border-line pt-10">
            <Titulo>Nas proximidades do imóvel</Titulo>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {i.proximidades.map((p) => {
                const Icone = iconeCategoria[p.categoria];
                return (
                  <div key={p.categoria}>
                    <p className="mb-2 flex items-center gap-2 text-[15px] font-semibold text-ink">
                      <Icone className="h-4 w-4 text-brand" /> {p.categoria}
                    </p>
                    <ul className="space-y-1.5">
                      {p.itens.map((it) => (
                        <li key={it.nome} className="flex justify-between gap-4 text-sm text-muted">
                          <span>{it.nome}</span>
                          <span className="shrink-0">{it.distancia}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          <section id="localizacao" className="mt-10 scroll-mt-24 border-t border-line pt-10">
            <Titulo>Localização</Titulo>
            <p className="mb-4 flex items-start gap-1.5 text-sm text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {enderecoCompleto}
            </p>
            <div className="overflow-hidden rounded-xl border border-line">
              <iframe title={`Mapa - ${i.nome}`} src={mapaEmbed} className="h-[340px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </section>
        </div>

        {/* Lateral fixa (computador) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Contato idBase="contato-lateral" {...propsContato} />
          </div>
        </aside>
      </div>

      <SecaoImoveis titulo="Você também pode gostar" imoveis={semelhantes(i, imoveis.filter((o) => o.ativo !== false))} larga />

      {/* Continue procurando */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-ink">Continue procurando</h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <ListaLinks titulo="Bairros próximos" links={outrosBairros.map((b) => ({ rotulo: `Imóveis em ${b}`, href: q({ finalidade: i.finalidade, q: b }) }))} />
          <ListaLinks
            titulo="Lançamentos"
            links={outrosLancamentos.map((o) => ({ rotulo: o.nome, href: linkImovel(o) }))}
          />
          <ListaLinks
            titulo={`Mais em ${i.bairro}`}
            links={[
              { rotulo: `Apartamentos em ${i.bairro}`, href: q({ finalidade: "venda", tipo: "Apartamento", q: i.bairro }) },
              { rotulo: `Casas em ${i.bairro}`, href: q({ finalidade: "venda", tipo: "Casa", q: i.bairro }) },
              { rotulo: `Imóveis para alugar em ${i.bairro}`, href: q({ finalidade: "aluguel", q: i.bairro }) },
              { rotulo: `Lançamentos em ${i.bairro}`, href: q({ finalidade: "venda", estagio: "na-planta", q: i.bairro }) },
            ]}
          />
          <ListaLinks
            titulo="Outros imóveis"
            links={[
              { rotulo: "Imóveis para alugar", href: q({ finalidade: "aluguel" }) },
              { rotulo: "Imóveis à venda", href: q({ finalidade: "venda" }) },
              { rotulo: "Imóveis na planta", href: q({ finalidade: "venda", estagio: "na-planta" }) },
              { rotulo: "Prontos para morar", href: q({ finalidade: "venda", estagio: "pronto" }) },
              { rotulo: "Casas à venda", href: q({ finalidade: "venda", tipo: "Casa" }) },
            ]}
          />
        </div>

        <nav aria-label="Você está em" className="mt-12 flex flex-wrap items-center gap-1.5 border-t border-line py-5 text-[13px] text-muted">
          <Link href="/" className="hover:text-brand">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href={q({ finalidade: i.finalidade, tipo: i.tipo })} className="hover:text-brand">
            {plural[i.tipo]} {finalidadeTexto} em {i.cidade}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href={q({ finalidade: i.finalidade, q: i.bairro })} className="hover:text-brand">
            {i.bairro}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-ink">Detalhes do imóvel</span>
        </nav>
      </section>

      {/* Barra fixa no celular */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-white px-4 py-3 shadow-[0_-6px_20px_rgba(0,0,0,0.08)] lg:hidden">
        <div className="min-w-0 flex-1">
          {i.preco != null ? (
            <>
              <p className="text-[11px] text-muted">{rotuloPreco(i)}</p>
              <p className="truncate text-base font-semibold text-brand">
                {reais(i.preco)}
                {i.finalidade === "aluguel" && <span className="text-xs font-normal text-muted">/mês</span>}
              </p>
            </>
          ) : (
            <p className="text-sm font-semibold text-brand">Valores sob consulta</p>
          )}
        </div>
        <a href="#contato" className="rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white">
          Tenho interesse
        </a>
        <a
          href={linkWhatsApp(`Olá! Tenho interesse no imóvel "${i.nome}" (código ${i.codigo}).`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp"
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#25d366] text-white"
        >
          <WhatsApp className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}

function ListaLinks({ titulo, links }: { titulo: string; links: { rotulo: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-3 text-[15px] font-semibold text-ink">{titulo}</h3>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.rotulo}>
            <Link href={l.href} className="block truncate text-[13.5px] text-muted transition hover:text-brand">
              {l.rotulo}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Indisponivel({ carregando }: { carregando: boolean }) {
  if (carregando) return <div className="min-h-[70vh]" />;
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <h1 className="text-2xl font-semibold text-ink">Este imóvel não está mais disponível</h1>
      <p className="mt-2 text-muted">Ele pode ter sido vendido ou alugado. Veja outras opções ou fale comigo que eu encontro algo parecido.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/imoveis?finalidade=venda" className="rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">
          Ver imóveis
        </Link>
        <a href={linkWhatsApp("Olá! Vi um imóvel no site que não está mais disponível. Tem algo parecido?")} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-brand px-6 py-3 font-semibold text-brand">
          Falar no WhatsApp
        </a>
      </div>
    </section>
  );
}
