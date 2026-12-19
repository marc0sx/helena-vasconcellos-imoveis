"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Plus, Save, Trash2 } from "lucide-react";
import { useDados } from "../Dados";
import EditorFotos from "./EditorFotos";
import MapaLocal from "./MapaLocal";
import { estados } from "@/lib/estados";
import { embedYoutube, idYoutube, linkYoutube } from "@/lib/youtube";
import { Cartao, Interruptor, TituloPagina, botaoPrimario, botaoSecundario, campo, rotulo } from "./ui";
import { nomeEstagio, nomeSecao, tiposImovel, unicoPeloTipo, type Estagio, type Imovel, type Secao, type Unidade } from "@/data/imoveis";
import { lazerApartamento, lazerCasa } from "@/data/detalhes";

// O formulário trabalha com textos (campos de digitar) e converte ao salvar
type Form = {
  nome: string;
  tipo: Imovel["tipo"];
  finalidade: Imovel["finalidade"];
  estagio: Estagio;
  secao: Secao | "";
  ativo: boolean;
  preco: string;
  condominio: string;
  iptu: string;
  previsaoEntrega: string;
  endereco: string;
  bairro: string;
  cidade: string;
  estado: string;
  areaMin: string;
  areaMax: string;
  dormitoriosMin: string;
  dormitoriosMax: string;
  suitesMin: string;
  suitesMax: string;
  banheirosMin: string;
  banheirosMax: string;
  vagas: string;
  descricao: string;
  fotos: string[];
  lazer: string[];
  unidades: Unidade[];
  mapa: Imovel["mapa"];
  video: string; // link colado (o código é extraído ao salvar)
};

const txt = (n: number | null | undefined) => (n == null ? "" : String(n));
const num = (s: string) => {
  const limpo = s.replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, "");
  return limpo === "" ? null : Number(limpo);
};

function paraForm(i?: Imovel): Form {
  return {
    nome: i?.nome ?? "",
    tipo: i?.tipo ?? "Casa", // a maioria dos cadastros é de casas
    finalidade: i?.finalidade ?? "venda",
    estagio: i?.estagio ?? "pronto",
    secao: i?.secao ?? "",
    ativo: i?.ativo !== false,
    preco: txt(i?.preco),
    condominio: txt(i?.condominio),
    iptu: txt(i?.iptu),
    previsaoEntrega: i?.previsaoEntrega ?? "",
    endereco: i?.endereco ?? "",
    bairro: i?.bairro ?? "",
    cidade: i?.cidade ?? "",
    estado: i?.estado ?? (i ? "SP" : ""),
    areaMin: txt(i?.areaMin),
    areaMax: txt(i?.areaMax),
    dormitoriosMin: txt(i?.dormitoriosMin),
    dormitoriosMax: txt(i?.dormitoriosMax),
    suitesMin: txt(i?.suitesMin),
    suitesMax: txt(i?.suitesMax),
    banheirosMin: txt(i?.banheirosMin),
    banheirosMax: txt(i?.banheirosMax),
    vagas: txt(i?.vagas),
    descricao: i?.descricao ?? "",
    fotos: i ? [i.imagem, ...(i.fotos ?? []).filter((f) => f !== i.imagem)] : [],
    lazer: i?.lazer ?? [],
    unidades: i?.unidades ?? [],
    mapa: i?.mapa ?? null,
    video: i?.video ? linkYoutube(i.video) : "",
  };
}

export default function FormImovel({ original }: { original?: Imovel }) {
  const router = useRouter();
  const { salvarImovel, proximoCodigo } = useDados();
  const [f, setF] = useState<Form>(() => paraForm(original));
  const [erros, setErros] = useState<string[]>([]);
  const [novoItemLazer, setNovoItemLazer] = useState("");

  const set =
    <K extends keyof Form>(campo: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setF((x) => ({ ...x, [campo]: e.target.value }));

  // Casa, ou imóvel para alugar: medidas e preço exatos, sem plantas
  const unico = unicoPeloTipo(f);
  const listaBase = f.tipo === "Casa" ? lazerCasa : f.tipo === "Casa em condomínio" ? [...lazerCasa, ...lazerApartamento] : lazerApartamento;
  const sugestoesLazer = [...new Set([...listaBase, ...f.lazer])];

  function alternarLazer(item: string) {
    setF((x) => ({ ...x, lazer: x.lazer.includes(item) ? x.lazer.filter((l) => l !== item) : [...x.lazer, item] }));
  }

  function adicionarLazer() {
    const item = novoItemLazer.trim();
    if (item && !f.lazer.includes(item)) setF((x) => ({ ...x, lazer: [...x.lazer, item] }));
    setNovoItemLazer("");
  }

  const mudarUnidade = (n: number, campo: keyof Unidade, valor: string) =>
    setF((x) => ({
      ...x,
      unidades: x.unidades.map((u, i) => (i === n ? { ...u, [campo]: campo === "nome" ? valor : campo === "preco" ? num(valor) : (num(valor) ?? 0) } : u)),
    }));

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    const problemas: string[] = [];
    if (!f.nome.trim()) problemas.push("Dê um nome ao imóvel.");
    if (!f.endereco.trim()) problemas.push("Preencha o endereço.");
    if (!f.bairro.trim() || !f.cidade.trim() || !f.estado) problemas.push("Preencha bairro, cidade e estado.");
    if (num(f.areaMin) == null) problemas.push("Informe a área.");
    if (num(f.dormitoriosMin) == null) problemas.push("Informe os dormitórios.");
    if (f.fotos.length === 0) problemas.push("Adicione pelo menos uma foto.");
    if (f.video.trim() && !idYoutube(f.video)) problemas.push("O link do vídeo não é do YouTube. Copie o link do vídeo e cole de novo.");
    setErros(problemas);
    if (problemas.length) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const areaMin = num(f.areaMin)!;
    const dormMin = num(f.dormitoriosMin)!;
    const imovel: Imovel = {
      codigo: original?.codigo ?? proximoCodigo(),
      nome: f.nome.trim(),
      tipo: f.tipo,
      finalidade: f.finalidade,
      estagio: f.estagio,
      secao: f.finalidade === "aluguel" ? null : f.secao || null,
      ativo: f.ativo,
      preco: num(f.preco),
      condominio: num(f.condominio),
      iptu: num(f.iptu),
      previsaoEntrega: f.estagio === "pronto" ? null : f.previsaoEntrega.trim() || null,
      endereco: f.endereco.trim(),
      bairro: f.bairro.trim(),
      cidade: f.cidade.trim(),
      estado: f.estado || undefined,
      areaMin,
      areaMax: unico ? areaMin : (num(f.areaMax) ?? areaMin),
      dormitoriosMin: dormMin,
      dormitoriosMax: unico ? dormMin : (num(f.dormitoriosMax) ?? dormMin),
      mapa: f.mapa,
      video: idYoutube(f.video) ?? undefined,
      vagas: num(f.vagas) ?? 0,
      imagem: f.fotos[0],
      fotos: f.fotos,
    };
    // campos opcionais: se ficarem vazios, o site completa com o texto padrão
    const opcionais: Partial<Imovel> = {
      descricao: f.descricao.trim() || undefined,
      suitesMin: num(f.suitesMin) ?? undefined,
      suitesMax: (unico ? null : num(f.suitesMax)) ?? num(f.suitesMin) ?? undefined,
      banheirosMin: num(f.banheirosMin) ?? undefined,
      banheirosMax: (unico ? null : num(f.banheirosMax)) ?? num(f.banheirosMin) ?? undefined,
      lazer: f.lazer.length ? f.lazer : undefined,
      unidades: !unico && f.unidades.length ? f.unidades : undefined,
      proximidades: original?.proximidades,
    };
    for (const [k, v] of Object.entries(opcionais)) if (v !== undefined) (imovel as Record<string, unknown>)[k] = v;

    await salvarImovel(imovel);
    router.push("/admin/imoveis");
  }

  const grupo = "grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4";
  const tituloBloco = "border-b border-line px-5 py-4 font-semibold text-ink";

  return (
    <form onSubmit={salvar} noValidate>
      <Link href="/admin/imoveis" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
        <ArrowLeft className="h-4 w-4" /> Imóveis
      </Link>
      <TituloPagina titulo={original ? `Editar ${original.codigo}` : "Novo imóvel"} descricao="Campos com * são obrigatórios. O que ficar em branco o site completa com um texto padrão.">
        <div className="flex items-center gap-4">
          <Interruptor
            ligado={f.ativo}
            onChange={(ativo) => setF((x) => ({ ...x, ativo }))}
            rotuloLigado="No site"
            rotuloDesligado="Oculto"
            descricao="Mostrar no site"
          />
          <button type="submit" className={botaoPrimario}>
            <Save className="h-4 w-4" /> Salvar
          </button>
        </div>
      </TituloPagina>

      {erros.length > 0 && (
        <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
          {erros.map((e) => (
            <p key={e}>{e}</p>
          ))}
        </div>
      )}

      <div className="space-y-5">
        <Cartao>
          <h2 className={tituloBloco}>Informações principais</h2>
          <div className={grupo}>
            <div className="sm:col-span-2">
              <label htmlFor="nome" className={rotulo}>
                Nome do imóvel ou empreendimento *
              </label>
              <input id="nome" value={f.nome} onChange={set("nome")} className={campo} placeholder="Ex.: Residencial Jardins" />
            </div>
            <div>
              <label htmlFor="tipo" className={rotulo}>
                Tipo
              </label>
              <select id="tipo" value={f.tipo} onChange={set("tipo")} className={campo}>
                {tiposImovel.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="finalidade" className={rotulo}>
                Finalidade
              </label>
              <select id="finalidade" value={f.finalidade} onChange={set("finalidade")} className={campo}>
                <option value="venda">Venda</option>
                <option value="aluguel">Aluguel</option>
              </select>
            </div>
            <div>
              <label htmlFor="estagio" className={rotulo}>
                Estágio
              </label>
              <select id="estagio" value={f.estagio} onChange={set("estagio")} className={campo}>
                {(Object.keys(nomeEstagio) as Estagio[]).map((e) => (
                  <option key={e} value={e}>
                    {nomeEstagio[e]}
                  </option>
                ))}
              </select>
            </div>
            {f.estagio !== "pronto" && (
              <div>
                <label htmlFor="entrega" className={rotulo}>
                  Previsão de entrega
                </label>
                <input id="entrega" value={f.previsaoEntrega} onChange={set("previsaoEntrega")} className={campo} placeholder="Ex.: Dez/2027" />
              </div>
            )}
            {f.finalidade === "venda" && (
              <div>
                <label htmlFor="secao" className={rotulo}>
                  Destaque na página inicial
                </label>
                <select id="secao" value={f.secao} onChange={set("secao")} className={campo}>
                  <option value="">Não destacar</option>
                  {(Object.keys(nomeSecao) as Secao[]).map((s) => (
                    <option key={s} value={s}>
                      {nomeSecao[s]}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </Cartao>

        <Cartao>
          <h2 className={tituloBloco}>Valores</h2>
          <div className={grupo}>
            <div>
              <label htmlFor="preco" className={rotulo}>
                {f.finalidade === "aluguel" ? "Aluguel por mês (R$)" : unico ? "Valor de venda (R$)" : "Preço a partir de (R$)"}
              </label>
              <input id="preco" inputMode="numeric" value={f.preco} onChange={set("preco")} className={campo} placeholder="Vazio = sob consulta" />
            </div>
            <div>
              <label htmlFor="condominio" className={rotulo}>
                Condomínio (R$)
              </label>
              <input id="condominio" inputMode="numeric" value={f.condominio} onChange={set("condominio")} className={campo} />
            </div>
            <div>
              <label htmlFor="iptu" className={rotulo}>
                IPTU (R$)
              </label>
              <input id="iptu" inputMode="numeric" value={f.iptu} onChange={set("iptu")} className={campo} />
            </div>
          </div>
        </Cartao>

        <Cartao>
          <h2 className={tituloBloco}>Localização</h2>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_110px]">
            <div className="sm:col-span-2 lg:col-span-1">
              <label htmlFor="endereco" className={rotulo}>
                Endereço *
              </label>
              <input id="endereco" value={f.endereco} onChange={set("endereco")} className={campo} placeholder="Ex.: Rua das Flores, 120" />
            </div>
            <div>
              <label htmlFor="bairro" className={rotulo}>
                Bairro *
              </label>
              <input id="bairro" value={f.bairro} onChange={set("bairro")} className={campo} />
            </div>
            <div>
              <label htmlFor="cidade" className={rotulo}>
                Cidade *
              </label>
              <input id="cidade" value={f.cidade} onChange={set("cidade")} className={campo} />
            </div>
            <div>
              <label htmlFor="estado" className={rotulo}>
                Estado *
              </label>
              <select id="estado" value={f.estado} onChange={set("estado")} className={campo}>
                <option value="">UF</option>
                {Object.keys(estados).map((uf) => (
                  <option key={uf} value={uf}>
                    {uf}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="px-5 pb-5">
            <MapaLocal
              endereco={f.endereco}
              bairro={f.bairro}
              cidade={f.cidade}
              estado={f.estado}
              ponto={f.mapa ?? null}
              onChange={(mapa) => setF((x) => ({ ...x, mapa }))}
            />
          </div>
        </Cartao>

        <Cartao>
          <h2 className={tituloBloco}>Características</h2>
          {unico ? (
            <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 lg:grid-cols-5">
              {(
                [
                  ["areaMin", "Área construída (m²) *"],
                  ["dormitoriosMin", "Dormitórios *"],
                  ["suitesMin", "Suítes"],
                  ["banheirosMin", "Banheiros"],
                  ["vagas", "Vagas"],
                ] as const
              ).map(([campoU, nome]) => (
                <div key={campoU}>
                  <label htmlFor={campoU} className={rotulo}>
                    {nome}
                  </label>
                  <input id={campoU} inputMode="numeric" value={f[campoU]} onChange={set(campoU)} className={campo} />
                </div>
              ))}
            </div>
          ) : (
          <>
          <p className="px-5 pt-4 text-[13px] text-muted">Em lançamentos com plantas diferentes, use o menor e o maior valor. Num imóvel só, preencha apenas o primeiro.</p>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-5">
            {(
              [
                ["Área (m²) *", "areaMin", "areaMax"],
                ["Dormitórios *", "dormitoriosMin", "dormitoriosMax"],
                ["Suítes", "suitesMin", "suitesMax"],
                ["Banheiros", "banheirosMin", "banheirosMax"],
              ] as const
            ).map(([nome, min, max]) => (
              <fieldset key={min}>
                <legend className={rotulo}>{nome}</legend>
                <div className="flex items-center gap-2">
                  <input aria-label={`${nome} mínimo`} inputMode="numeric" value={f[min]} onChange={set(min)} className={campo} />
                  <span className="text-muted">a</span>
                  <input aria-label={`${nome} máximo`} inputMode="numeric" value={f[max]} onChange={set(max)} className={campo} />
                </div>
              </fieldset>
            ))}
            <div>
              <label htmlFor="vagas" className={rotulo}>
                Vagas
              </label>
              <input id="vagas" inputMode="numeric" value={f.vagas} onChange={set("vagas")} className={campo} />
            </div>
          </div>
          </>
          )}
        </Cartao>

        <Cartao>
          <h2 className={tituloBloco}>Fotos *</h2>
          <div className="p-5">
            <EditorFotos fotos={f.fotos} onChange={(fotos) => setF((x) => ({ ...x, fotos }))} />
          </div>
        </Cartao>

        <Cartao>
          <h2 className={tituloBloco}>Vídeo do YouTube (opcional)</h2>
          <div className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-2">
            <div>
              <label htmlFor="video" className={rotulo}>
                Link do vídeo
              </label>
              <input id="video" value={f.video} onChange={set("video")} className={campo} placeholder="Ex.: https://youtu.be/..." />
              <p className="mt-2 text-[12px] text-muted">
                No YouTube, toque em “Compartilhar” e copie o link. Vale vídeo normal ou Shorts. Ele aparece na página do imóvel, abaixo da descrição.
              </p>
              {f.video.trim() && !idYoutube(f.video) && <p className="mt-2 text-sm text-red-600">Esse link não é de um vídeo do YouTube.</p>}
            </div>
            {idYoutube(f.video) && (
              <div className="aspect-video overflow-hidden rounded-lg bg-ink">
                <iframe src={embedYoutube(idYoutube(f.video)!)} title="Prévia do vídeo" className="h-full w-full" allowFullScreen />
              </div>
            )}
          </div>
        </Cartao>

        <Cartao>
          <h2 className={tituloBloco}>Descrição</h2>
          <div className="p-5">
            <textarea
              aria-label="Descrição"
              value={f.descricao}
              onChange={set("descricao")}
              rows={7}
              className={campo}
              placeholder="Conte o que o imóvel tem de especial. Deixe uma linha em branco entre os parágrafos."
            />
          </div>
        </Cartao>

        <Cartao>
          <h2 className={tituloBloco}>{f.tipo === "Casa" ? "O que a casa tem" : f.tipo === "Casa em condomínio" ? "O que a casa e o condomínio têm" : "Instalações do condomínio"}</h2>
          <div className="p-5">
            <div className="flex flex-wrap gap-2">
              {sugestoesLazer.map((item) => {
                const marcado = f.lazer.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => alternarLazer(item)}
                    aria-pressed={marcado}
                    className={`rounded-full border px-3.5 py-1.5 text-sm transition ${marcado ? "border-brand bg-brand text-white" : "border-line text-ink hover:border-brand"}`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex max-w-md gap-2">
              <input
                value={novoItemLazer}
                onChange={(e) => setNovoItemLazer(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), adicionarLazer())}
                placeholder="Outro item"
                aria-label="Outro item"
                className={campo}
              />
              <button type="button" onClick={adicionarLazer} className={`${botaoSecundario} shrink-0`}>
                <Plus className="h-4 w-4" /> Incluir
              </button>
            </div>
          </div>
        </Cartao>

        {!unico && (
          <Cartao>
            <h2 className={tituloBloco}>Tipos de unidades (plantas)</h2>
            <div className="space-y-3 p-5">
              {f.unidades.map((u, n) => (
                <div key={n} className="grid grid-cols-2 items-end gap-2 rounded-lg bg-[#f7f9fa] p-3 sm:grid-cols-[2fr_repeat(5,1fr)_1.5fr_auto]">
                  {(
                    [
                      ["nome", "Nome"],
                      ["area", "m²"],
                      ["dormitorios", "Dorm."],
                      ["suites", "Suítes"],
                      ["banheiros", "Banh."],
                      ["vagas", "Vagas"],
                      ["preco", "Preço (R$)"],
                    ] as const
                  ).map(([campoU, nomeU]) => (
                    <label key={campoU} className={campoU === "nome" ? "col-span-2 sm:col-span-1" : ""}>
                      <span className="mb-1 block text-[12px] text-muted">{nomeU}</span>
                      <input
                        value={u[campoU] == null ? "" : String(u[campoU])}
                        onChange={(e) => mudarUnidade(n, campoU, e.target.value)}
                        inputMode={campoU === "nome" ? "text" : "numeric"}
                        className={campo}
                      />
                    </label>
                  ))}
                  <button
                    type="button"
                    onClick={() => setF((x) => ({ ...x, unidades: x.unidades.filter((_, i) => i !== n) }))}
                    className="rounded-lg p-2.5 text-red-600 hover:bg-red-50"
                    aria-label="Remover unidade"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setF((x) => ({
                    ...x,
                    unidades: [...x.unidades, { nome: `Final ${x.unidades.length + 1}`, area: 0, dormitorios: 0, suites: 0, banheiros: 0, vagas: 0, preco: null }],
                  }))
                }
                className={botaoSecundario}
              >
                <Plus className="h-4 w-4" /> Adicionar unidade
              </button>
              {f.unidades.length === 0 && <p className="text-[13px] text-muted">Sem unidades cadastradas, o site monta a tabela com base nas características.</p>}
            </div>
          </Cartao>
        )}
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 mt-6 flex justify-end gap-2 border-t border-line bg-white/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <Link href="/admin/imoveis" className={botaoSecundario}>
          Cancelar
        </Link>
        <button type="submit" className={botaoPrimario}>
          <Save className="h-4 w-4" /> Salvar imóvel
        </button>
      </div>
    </form>
  );
}
