// Fotos do Google Drive. Funcionam só se o arquivo/pasta estiver compartilhado
// como "Qualquer pessoa com o link".

// Chave da API do Google (Google Cloud → APIs e serviços → Credenciais),
// com a "Google Drive API" ativada. Só é necessária para importar uma PASTA inteira.
// Em um site estático ela fica visível: restrinja a chave ao endereço do site e à Drive API.
export const chaveGoogle = process.env.NEXT_PUBLIC_GOOGLE_API_KEY ?? "";

export function idArquivoDrive(link: string) {
  const m = link.match(/drive\.google\.com\/(?:file\/d\/|open\?(?:.*&)?id=|uc\?(?:.*&)?id=|thumbnail\?(?:.*&)?id=)([\w-]{20,})/);
  return m ? m[1] : null;
}

export function idPastaDrive(link: string) {
  const m = link.match(/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([\w-]{10,})/);
  return m ? m[1] : null;
}

// Endereço da imagem que pode ser mostrado direto no site
export const fotoDrive = (id: string, largura = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${largura}`;

export async function listarFotosDaPasta(pastaId: string): Promise<string[]> {
  const q = `'${pastaId}' in parents and mimeType contains 'image/' and trashed = false`;
  const params = new URLSearchParams({ q, fields: "files(id,name)", orderBy: "name", pageSize: "200", key: chaveGoogle });
  const resposta = await fetch(`https://www.googleapis.com/drive/v3/files?${params}`);
  if (!resposta.ok) throw new Error(String(resposta.status));
  const dados = (await resposta.json()) as { files?: { id: string }[] };
  return (dados.files ?? []).map((f) => fotoDrive(f.id));
}

// Fotos de bancos de imagem que o Next consegue otimizar; as demais são mostradas como estão
export const otimizavel = (src: string) => src.startsWith("https://images.unsplash.com/");
