"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { useDados } from "@/components/Dados";
import EditorFotos from "@/components/admin/EditorFotos";
import { Cartao, TituloPagina, botaoPrimario } from "@/components/admin/ui";

export default function Banner() {
  const { banner, salvarBanner, carregado } = useDados();
  const [fotos, setFotos] = useState<string[]>([]);
  const [salvo, setSalvo] = useState(false);

  useEffect(() => {
    if (carregado) setFotos(banner.map((b) => b.src));
  }, [carregado, banner]);

  const mudou = fotos.join("|") !== banner.map((b) => b.src).join("|");

  async function salvar() {
    // mantém a descrição das fotos que já existiam
    const alt = new Map(banner.map((b) => [b.src, b.alt]));
    await salvarBanner(fotos.map((src) => ({ src, alt: alt.get(src) ?? "Imóvel em destaque" })));
    setSalvo(true);
    setTimeout(() => setSalvo(false), 2500);
  }

  return (
    <>
      <TituloPagina titulo="Banner da página inicial" descricao="Fotos que passam no topo do site, uma a cada 6 segundos. Use fotos na horizontal e com boa luz.">
        <button type="button" onClick={salvar} disabled={!mudou || fotos.length === 0} className={botaoPrimario}>
          <Save className="h-4 w-4" /> {salvo ? "Salvo!" : "Salvar"}
        </button>
      </TituloPagina>
      <Cartao className="p-5">
        <EditorFotos fotos={fotos} onChange={setFotos} rotuloPrimeira="Primeira" />
        {fotos.length === 0 && <p className="mt-3 text-sm text-red-600">Deixe pelo menos uma foto no banner.</p>}
      </Cartao>
    </>
  );
}
