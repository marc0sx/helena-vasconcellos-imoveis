"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Link2, Loader2, Star, Upload, X } from "lucide-react";
import { prepararFoto } from "@/lib/fotos";
import { chaveGoogle, fotoDrive, idArquivoDrive, idPastaDrive, listarFotosDaPasta } from "@/lib/drive";
import { botaoSecundario, campo } from "./ui";

type Props = {
  fotos: string[];
  onChange: (fotos: string[]) => void;
  rotuloPrimeira?: string; // ex.: "Capa"
};

export default function EditorFotos({ fotos, onChange, rotuloPrimeira = "Capa" }: Props) {
  const entrada = useRef<HTMLInputElement>(null);
  const [processando, setProcessando] = useState(0);
  const [link, setLink] = useState("");
  const [erro, setErro] = useState("");

  async function enviar(arquivos: FileList | null) {
    if (!arquivos?.length) return;
    setErro("");
    setProcessando(arquivos.length);
    const novas: string[] = [];
    for (const arq of Array.from(arquivos)) {
      try {
        novas.push(await prepararFoto(arq));
      } catch {
        setErro(`Não foi possível usar "${arq.name}". Envie fotos JPG ou PNG.`);
      }
      setProcessando((n) => n - 1);
    }
    onChange([...fotos, ...novas]);
    if (entrada.current) entrada.current.value = "";
  }

  const [aviso, setAviso] = useState("");

  async function adicionarLink() {
    const url = link.trim();
    setErro("");
    setAviso("");
    if (!/^https?:\/\//.test(url)) {
      setErro("Cole um link começando com http:// ou https://");
      return;
    }

    // Pasta do Google Drive: puxa todas as fotos de uma vez
    const pasta = idPastaDrive(url);
    if (pasta) {
      if (!chaveGoogle) {
        setErro(
          "Importar a pasta inteira ainda não está ativado nesta demonstração (falta configurar a chave do Google). Por enquanto, envie as fotos ou cole o link de cada foto do Drive.",
        );
        return;
      }
      setProcessando(1);
      try {
        const doDrive = await listarFotosDaPasta(pasta);
        if (doDrive.length === 0) {
          setErro("Não encontrei fotos nessa pasta. Confira se ela está compartilhada como “Qualquer pessoa com o link”.");
        } else {
          const novas = doDrive.filter((f) => !fotos.includes(f));
          onChange([...fotos, ...novas]);
          setAviso(`${novas.length} ${novas.length === 1 ? "foto importada" : "fotos importadas"} do Google Drive.`);
          setLink("");
        }
      } catch {
        setErro("Não consegui abrir a pasta. Confira se ela está compartilhada como “Qualquer pessoa com o link”.");
      } finally {
        setProcessando(0);
      }
      return;
    }

    // Foto do Google Drive: troca pelo endereço que mostra a imagem
    const arquivo = idArquivoDrive(url);
    onChange([...fotos, arquivo ? fotoDrive(arquivo) : url]);
    setLink("");
  }

  const mover = (de: number, para: number) => {
    if (para < 0 || para >= fotos.length) return;
    const nova = [...fotos];
    const [f] = nova.splice(de, 1);
    nova.splice(para, 0, f);
    onChange(nova);
  };

  const botaoFoto = "rounded-md bg-white/90 p-1.5 text-ink shadow hover:bg-white disabled:opacity-30";

  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {fotos.map((f, i) => (
          <li key={f.slice(0, 80) + i} className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-brand-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f} alt={`Foto ${i + 1}`} className="h-full w-full object-cover" />
            {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-brand-dark">{rotuloPrimeira}</span>}
            <div className="absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-gradient-to-t from-black/50 to-transparent p-2">
              <div className="flex gap-1">
                <button type="button" onClick={() => mover(i, i - 1)} disabled={i === 0} className={botaoFoto} aria-label="Mover para a esquerda">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => mover(i, i + 1)} disabled={i === fotos.length - 1} className={botaoFoto} aria-label="Mover para a direita">
                  <ArrowRight className="h-4 w-4" />
                </button>
                {i > 0 && (
                  <button type="button" onClick={() => mover(i, 0)} className={botaoFoto} aria-label={`Usar como ${rotuloPrimeira.toLowerCase()}`} title={`Usar como ${rotuloPrimeira.toLowerCase()}`}>
                    <Star className="h-4 w-4" />
                  </button>
                )}
              </div>
              <button type="button" onClick={() => onChange(fotos.filter((_, n) => n !== i))} className={`${botaoFoto} text-red-600`} aria-label="Remover foto">
                <X className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
        {Array.from({ length: processando }).map((_, i) => (
          <li key={`p${i}`} className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-line text-muted">
            <Loader2 className="h-6 w-6 animate-spin" />
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => entrada.current?.click()}
            className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-line text-sm font-medium text-brand transition hover:border-brand hover:bg-brand-soft"
          >
            <Upload className="h-6 w-6" />
            Enviar fotos
          </button>
        </li>
      </ul>
      <input ref={entrada} type="file" accept="image/*" multiple className="hidden" onChange={(e) => enviar(e.target.files)} />

      <div className="mt-3 flex gap-2">
        <input
          value={link}
          onChange={(e) => setLink(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), adicionarLink())}
          placeholder="Ou cole o link de uma foto ou de uma pasta do Google Drive"
          className={campo}
          aria-label="Link da foto ou pasta"
        />
        <button type="button" onClick={adicionarLink} className={`${botaoSecundario} shrink-0`}>
          <Link2 className="h-4 w-4" /> Adicionar
        </button>
      </div>
      {erro && <p className="mt-2 text-sm text-red-600">{erro}</p>}
      {aviso && <p className="mt-2 text-sm text-brand">{aviso}</p>}
      <p className="mt-2 text-[12px] text-muted">
        Use as setas para ordenar e a estrela para escolher a {rotuloPrimeira.toLowerCase()}. Fotos do Google Drive precisam estar compartilhadas como “Qualquer
        pessoa com o link”.
      </p>
    </div>
  );
}
