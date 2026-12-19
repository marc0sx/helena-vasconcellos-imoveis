// Pega o código do vídeo a partir de qualquer link do YouTube:
// youtube.com/watch?v=ID, youtu.be/ID, youtube.com/shorts/ID, youtube.com/embed/ID
export function idYoutube(link: string): string | null {
  const texto = link.trim();
  if (/^[\w-]{11}$/.test(texto)) return texto;
  const m = texto.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export const embedYoutube = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
export const linkYoutube = (id: string) => `https://www.youtube.com/watch?v=${id}`;
