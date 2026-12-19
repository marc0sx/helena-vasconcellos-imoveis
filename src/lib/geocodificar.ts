// Encontra as coordenadas de um endereço no OpenStreetMap (Nominatim, gratuito).
// Tenta do mais exato ao mais aproximado: rua e número → rua → bairro → cidade.

import { estados } from "./estados";

export type Ponto = { lat: number; lng: number };
export type Precisao = "rua" | "bairro" | "cidade";
export type Endereco = { endereco: string; bairro: string; cidade: string; estado: string };

// "Av José Galdino" → "Avenida José Galdino" (o mapa conhece os nomes por extenso)
const abreviacoes: [RegExp, string][] = [
  [/^av(da|\.)?\.?\s+/i, "Avenida "],
  [/^r\.?\s+/i, "Rua "],
  [/^al\.?\s+/i, "Alameda "],
  [/^trav?\.?\s+/i, "Travessa "],
  [/^(p[çc]a?|pra[çc])\.?\s+/i, "Praça "],
  [/^rod\.?\s+/i, "Rodovia "],
  [/^estr\.?\s+/i, "Estrada "],
];

function separarNumero(endereco: string) {
  // "Rua X, 122" | "Rua X 122" | "Rua X, nº 122 - apto 3"
  const m = endereco.trim().match(/^(.*?)[,\s]+(?:n[º°o.]?\s*)?(\d+[a-zA-Z]?)\b.*$/);
  let rua = (m ? m[1] : endereco).trim().replace(/,$/, "");
  for (const [re, nome] of abreviacoes) rua = rua.replace(re, nome);
  return { rua, numero: m ? m[2] : "" };
}

async function consultar(params: Record<string, string>): Promise<Ponto | null> {
  const q = new URLSearchParams({ format: "json", limit: "1", countrycodes: "br", "accept-language": "pt-BR", ...params });
  const resposta = await fetch(`https://nominatim.openstreetmap.org/search?${q}`);
  if (!resposta.ok) throw new Error("Falha na busca");
  const dados = (await resposta.json()) as { lat: string; lon: string }[];
  return dados[0] ? { lat: Number(dados[0].lat), lng: Number(dados[0].lon) } : null;
}

const pausa = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function geocodificar(e: Endereco): Promise<{ ponto: Ponto; precisao: Precisao } | null> {
  const estado = estados[e.estado] ?? e.estado;
  const cidade = e.cidade.trim();
  const bairro = e.bairro.trim();
  const { rua, numero } = separarNumero(e.endereco);

  const tentativas: [Precisao, Record<string, string>][] = [];
  if (rua) {
    tentativas.push(["rua", { street: `${numero} ${rua}`.trim(), city: cidade, state: estado }]);
    if (numero) tentativas.push(["rua", { street: rua, city: cidade, state: estado }]);
    tentativas.push(["rua", { q: `${rua}, ${bairro}, ${cidade}, ${estado}` }]);
  }
  // "Centro" costuma achar outro lugar com esse nome; o ponto da própria cidade já é o centro
  const ehCentro = bairro.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() === "centro";
  if (bairro && !ehCentro) tentativas.push(["bairro", { q: `${bairro}, ${cidade}, ${estado}` }]);
  tentativas.push(["cidade", { city: cidade, state: estado }]);

  for (let n = 0; n < tentativas.length; n++) {
    if (n > 0) await pausa(1000); // o serviço pede no máximo 1 busca por segundo
    const [precisao, params] = tentativas[n];
    const ponto = await consultar(params);
    if (ponto) return { ponto, precisao };
  }
  return null;
}
