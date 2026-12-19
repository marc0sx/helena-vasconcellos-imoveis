"use client";

// Localização do imóvel no cadastro:
// 1. a corretora preenche endereço, bairro, cidade e estado;
// 2. clica em "Localizar no mapa" e o mapa vai até lá;
// 3. se precisar, arrasta o marcador (ou clica no mapa) para o ponto exato.
// Também aceita colar um link do Google Maps ou as coordenadas.
// Mapa do OpenStreetMap e satélite da Esri: nenhum precisa de chave nem de conta.

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type * as Leaflet from "leaflet";
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, MapPin, Search, Trash2 } from "lucide-react";
import { geocodificar, type Endereco, type Ponto, type Precisao } from "@/lib/geocodificar";
import { lerLocal, linkGoogleMaps, textoCoordenadas } from "@/lib/coordenadas";
import { botaoPrimario, botaoSecundario, campo } from "./ui";

type Props = Endereco & { ponto: Ponto | null; onChange: (p: Ponto | null) => void };

const ZOOM: Record<Precisao, number> = { rua: 17, bairro: 15, cidade: 15 };

const ICONE_PIN = `<svg viewBox="0 0 24 36" width="32" height="46" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 36 12 36s12-15.2 12-24.1C24 5.3 18.6 0 12 0z" fill="#0f4c5c"/><circle cx="12" cy="12" r="4.6" fill="#c9a45c"/></svg>`;

const chaveDe = (e: Endereco) => [e.endereco, e.bairro, e.cidade, e.estado].map((s) => s.trim().toLowerCase()).join("|");

export default function MapaLocal({ endereco, bairro, cidade, estado, ponto, onChange }: Props) {
  const caixa = useRef<HTMLDivElement>(null);
  const lib = useRef<typeof Leaflet | null>(null);
  const mapa = useRef<Leaflet.Map | null>(null);
  const marcador = useRef<Leaflet.Marker | null>(null);
  const zoomInicial = useRef(17);
  const aoMudar = useRef(onChange);
  const [pronto, setPronto] = useState(false);
  const [situacao, setSituacao] = useState<"" | "buscando" | "nao-achou" | "erro">("");
  const [precisao, setPrecisao] = useState<Precisao | null>(null);
  const [camada, setCamada] = useState<"mapa" | "satelite">("mapa");
  const camadas = useRef<{ mapa: Leaflet.Layer; satelite: Leaflet.Layer } | null>(null);
  const [colado, setColado] = useState("");
  const [erroColado, setErroColado] = useState("");

  const chave = chaveDe({ endereco, bairro, cidade, estado });
  // endereço usado na última localização (ao editar, o ponto salvo vale para o endereço salvo)
  const [localizadoCom, setLocalizadoCom] = useState<string | null>(ponto ? chave : null);
  const faltando = [!endereco.trim() && "endereço", !bairro.trim() && "bairro", !cidade.trim() && "cidade", !estado && "estado"].filter(Boolean) as string[];
  const enderecoMudou = !!ponto && localizadoCom !== null && localizadoCom !== chave;
  const temMapa = !!ponto;

  useEffect(() => {
    aoMudar.current = onChange;
  }, [onChange]);

  // Troca entre mapa de ruas e satélite
  const camadaAtual = useRef(camada);
  useEffect(() => {
    camadaAtual.current = camada;
    const m = mapa.current;
    const c = camadas.current;
    if (!m || !c) return;
    const [mostrar, esconder] = camada === "satelite" ? [c.satelite, c.mapa] : [c.mapa, c.satelite];
    m.removeLayer(esconder);
    if (!m.hasLayer(mostrar)) mostrar.addTo(m);
  }, [camada, pronto]);

  // O mapa só existe depois de localizar (o Leaflet só funciona no navegador)
  useEffect(() => {
    if (!temMapa) return;
    let cancelado = false;
    import("leaflet").then((mod) => {
      if (cancelado || !caixa.current) return;
      const L = (mod as unknown as { default?: typeof Leaflet }).default ?? (mod as typeof Leaflet);
      lib.current = L;
      const m = L.map(caixa.current, { scrollWheelZoom: true, maxZoom: 19 });
      const mapaRuas = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      });
      // Satélite com nomes de ruas por cima (ajuda a achar a casa em cidades com mapa pouco detalhado)
      const esri = (servico: string) => `https://server.arcgisonline.com/ArcGIS/rest/services/${servico}/MapServer/tile/{z}/{y}/{x}`;
      const satelite = L.layerGroup([
        L.tileLayer(esri("World_Imagery"), { maxZoom: 19, maxNativeZoom: 18, attribution: "Imagens &copy; Esri" }),
        L.tileLayer(esri("Reference/World_Transportation"), { maxZoom: 19, maxNativeZoom: 18 }),
        L.tileLayer(esri("Reference/World_Boundaries_and_Places"), { maxZoom: 19, maxNativeZoom: 18 }),
      ]);
      camadas.current = { mapa: mapaRuas, satelite };
      (camadaAtual.current === "satelite" ? satelite : mapaRuas).addTo(m);
      m.on("click", (e: Leaflet.LeafletMouseEvent) => aoMudar.current({ lat: e.latlng.lat, lng: e.latlng.lng }));
      mapa.current = m;
      setPronto(true);
    });
    return () => {
      cancelado = true;
      mapa.current?.remove();
      mapa.current = null;
      marcador.current = null;
      camadas.current = null;
      setPronto(false);
    };
  }, [temMapa]);

  // Primeira vez que o mapa aparece: centraliza no ponto
  useEffect(() => {
    if (pronto && ponto) mapa.current?.setView([ponto.lat, ponto.lng], zoomInicial.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pronto]);

  // Marcador sempre no ponto salvo; arrastável para o ajuste fino
  useEffect(() => {
    const L = lib.current;
    const m = mapa.current;
    if (!pronto || !L || !m || !ponto) return;
    if (!marcador.current) {
      const icone = L.divIcon({ html: ICONE_PIN, className: "", iconSize: [32, 46], iconAnchor: [16, 46] });
      const mk = L.marker([ponto.lat, ponto.lng], { draggable: true, icon: icone, keyboard: false }).addTo(m);
      mk.on("dragend", () => {
        const p = mk.getLatLng();
        aoMudar.current({ lat: p.lat, lng: p.lng });
      });
      marcador.current = mk;
    } else {
      marcador.current.setLatLng([ponto.lat, ponto.lng]);
    }
  }, [pronto, ponto]);

  async function localizar() {
    if (faltando.length) return;
    setSituacao("buscando");
    try {
      const achado = await geocodificar({ endereco, bairro, cidade, estado });
      if (!achado) {
        setSituacao("nao-achou");
        return;
      }
      setSituacao("");
      setPrecisao(achado.precisao);
      setLocalizadoCom(chave);
      zoomInicial.current = ZOOM[achado.precisao];
      mapa.current?.setView([achado.ponto.lat, achado.ponto.lng], ZOOM[achado.precisao]);
      onChange(achado.ponto);
    } catch {
      setSituacao("erro");
    }
  }

  // Link do Google Maps ou coordenadas coladas
  function usarColado() {
    const leitura = lerLocal(colado);
    if (!leitura.ok) {
      setErroColado(
        leitura.motivo === "link-curto"
          ? "Links curtos (maps.app.goo.gl) não dão para ler. Abra o link, copie o endereço completo da barra do navegador e cole aqui, ou cole as coordenadas."
          : "Não reconheci. Cole as coordenadas (ex.: -7.889100, -37.120300) ou o link completo do Google Maps.",
      );
      return;
    }
    setErroColado("");
    setColado("");
    setSituacao("");
    setPrecisao(null);
    setLocalizadoCom(chave);
    zoomInicial.current = 18;
    mapa.current?.setView([leitura.ponto.lat, leitura.ponto.lng], 18);
    onChange(leitura.ponto);
  }

  function remover() {
    onChange(null);
    setLocalizadoCom(null);
    setPrecisao(null);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={localizar} disabled={faltando.length > 0 || situacao === "buscando"} className={botaoPrimario}>
          {situacao === "buscando" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          {situacao === "buscando" ? "Localizando…" : ponto ? "Localizar de novo" : "Localizar no mapa"}
        </button>
        {faltando.length > 0 && <p className="text-[13px] text-muted">Preencha {faltando.join(", ").replace(/, ([^,]*)$/, " e $1")} para localizar.</p>}
        {situacao === "nao-achou" && (
          <p className="flex items-center gap-1.5 text-[13px] text-red-600">
            <AlertCircle className="h-4 w-4 shrink-0" /> Não encontrei esse endereço. Confira a cidade e o estado.
          </p>
        )}
        {situacao === "erro" && (
          <p className="flex items-center gap-1.5 text-[13px] text-red-600">
            <AlertCircle className="h-4 w-4 shrink-0" /> Não foi possível buscar agora. Verifique a internet e tente de novo.
          </p>
        )}
      </div>

      <div className="mt-4 rounded-lg bg-[#f7f9fa] p-3">
        <label htmlFor="local-colado" className="mb-1 block text-[13px] font-medium text-ink">
          Ou cole o link do Google Maps ou as coordenadas
        </label>
        <div className="flex gap-2">
          <input
            id="local-colado"
            value={colado}
            onChange={(e) => setColado(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), usarColado())}
            placeholder="Ex.: -7.889100, -37.120300"
            className={campo}
          />
          <button type="button" onClick={usarColado} disabled={!colado.trim()} className={`${botaoSecundario} shrink-0 disabled:opacity-50`}>
            <MapPin className="h-4 w-4" /> Usar
          </button>
        </div>
        {erroColado ? (
          <p className="mt-2 text-[13px] text-red-600">{erroColado}</p>
        ) : (
          <p className="mt-2 text-[12px] text-muted">
            No Google Maps do computador, clique com o botão direito no imóvel e clique nos números que aparecem (eles são copiados). No celular, toque e segure no
            imóvel e copie as coordenadas.
          </p>
        )}
      </div>

      {temMapa ? (
        <>
          {enderecoMudou && (
            <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-gold-soft px-3 py-2 text-[13px] text-[#6d5420]">
              <AlertCircle className="h-4 w-4 shrink-0" /> Você mudou o endereço. Clique em “Localizar de novo” para atualizar o mapa.
            </p>
          )}
          {precisao && precisao !== "rua" && (
            <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-gold-soft px-3 py-2 text-[13px] text-[#6d5420]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {precisao === "bairro" ? "Não achei a rua no mapa; o marcador está no bairro." : "Não achei a rua no mapa; o marcador está no centro da cidade."} Use o
              satélite para achar o imóvel e arraste o marcador até ele, ou cole as coordenadas acima.
            </p>
          )}
          <div className="relative isolate mt-3 overflow-hidden rounded-lg border border-line">
            <div ref={caixa} className="h-80 w-full bg-brand-soft sm:h-[26rem]" aria-label="Mapa com a localização do imóvel" />
            <div className="absolute right-2 top-2 z-[1000] flex overflow-hidden rounded-lg border border-line bg-white text-[13px] font-semibold shadow">
              {(["mapa", "satelite"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCamada(c)}
                  aria-pressed={camada === c}
                  className={`px-3 py-1.5 transition ${camada === c ? "bg-brand text-white" : "text-ink hover:bg-brand-soft"}`}
                >
                  {c === "mapa" ? "Mapa" : "Satélite"}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[13px]">
            <p className="flex items-center gap-1.5 text-brand">
              <CheckCircle2 className="h-4 w-4 shrink-0" /> Arraste o mapa para mover, use a rodinha do mouse ou + e − para o zoom, e arraste o marcador até o
              imóvel.
            </p>
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[13px]">
            <p className="text-muted">
              Coordenadas: <span className="font-medium tabular-nums text-ink">{ponto && textoCoordenadas(ponto)}</span>
            </p>
            <div className="flex flex-wrap gap-4">
              {ponto && (
                <a href={linkGoogleMaps(ponto)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-semibold text-brand hover:underline">
                  <ExternalLink className="h-4 w-4" /> Conferir no Google Maps
                </a>
              )}
              <button type="button" onClick={remover} className="flex items-center gap-1.5 font-semibold text-muted hover:text-red-600">
                <Trash2 className="h-4 w-4" /> Remover do mapa
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="mt-3 flex h-28 items-center justify-center gap-2 rounded-lg border-2 border-dashed border-line px-4 text-center text-[13px] text-muted">
          <MapPin className="h-5 w-5 shrink-0 text-gold" />
          Preencha o endereço completo e clique em “Localizar no mapa”.
        </div>
      )}
    </div>
  );
}
