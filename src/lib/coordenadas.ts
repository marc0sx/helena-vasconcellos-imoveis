// Lê um ponto do mapa a partir do que a corretora colar:
// - coordenadas: "-7.8891, -37.1203" ou "-7,8891 -37,1203"
// - graus/minutos/segundos: 7°53'20.8"S 37°07'13.1"W
// - link completo do Google Maps (com @lat,lng, !3d…!4d…, ?q=lat,lng)

export type Ponto = { lat: number; lng: number };
export type Leitura = { ok: true; ponto: Ponto } | { ok: false; motivo: "link-curto" | "nao-reconhecido" };

const valido = (lat: number, lng: number) => Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && !(lat === 0 && lng === 0);

function grausParaDecimal(g: string, m: string, s: string, hemisferio: string) {
  const v = Number(g) + Number(m) / 60 + Number(s) / 3600;
  return /[SWO]/i.test(hemisferio) ? -v : v;
}

export function lerLocal(entrada: string): Leitura {
  let t = entrada.trim();
  try {
    t = decodeURIComponent(t);
  } catch {}
  if (!t) return { ok: false, motivo: "nao-reconhecido" };
  if (/maps\.app\.goo\.gl|goo\.gl\/maps|g\.co\/kgs/i.test(t)) return { ok: false, motivo: "link-curto" };

  const n = "(-?\\d{1,3}(?:\\.\\d+)?)";
  const padroes = [
    new RegExp(`!3d${n}!4d${n}`), // ponto marcado no link do Google Maps (o mais exato)
    new RegExp(`[?&](?:q|query|ll|destination|daddr|center)=(?:loc:)?${n}\\s*,\\s*${n}`),
    new RegExp(`@${n},${n}`), // centro da tela do Google Maps
    new RegExp(`^${n}\\s*[,;]?\\s+${n}$|^${n}\\s*[,;]\\s*${n}$`),
  ];
  for (const re of padroes) {
    const m = t.match(re);
    if (m) {
      const [lat, lng] = m.slice(1).filter((x) => x !== undefined).map(Number);
      if (valido(lat, lng)) return { ok: true, ponto: { lat, lng } };
    }
  }

  // Vírgula como separador decimal: "-7,8891 -37,1203" ou "-7,8891; -37,1203"
  const br = t.match(/^(-?\d{1,3},\d+)\s*[;\s]\s*(-?\d{1,3},\d+)$/);
  if (br) {
    const lat = Number(br[1].replace(",", "."));
    const lng = Number(br[2].replace(",", "."));
    if (valido(lat, lng)) return { ok: true, ponto: { lat, lng } };
  }

  // 7°53'20.8"S 37°07'13.1"W (L/O também valem para leste/oeste)
  const dms = t.match(/(\d{1,3})°\s*(\d{1,2})['′]\s*([\d.,]+)["″]?\s*([NS])[\s,]+(\d{1,3})°\s*(\d{1,2})['′]\s*([\d.,]+)["″]?\s*([EWLO])/i);
  if (dms) {
    const lat = grausParaDecimal(dms[1], dms[2], dms[3].replace(",", "."), dms[4]);
    const lng = grausParaDecimal(dms[5], dms[6], dms[7].replace(",", "."), dms[8]);
    if (valido(lat, lng)) return { ok: true, ponto: { lat, lng } };
  }

  return { ok: false, motivo: "nao-reconhecido" };
}

export const textoCoordenadas = (p: Ponto) => `${p.lat.toFixed(6)}, ${p.lng.toFixed(6)}`;
export const linkGoogleMaps = (p: Ponto) => `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`;
