"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import FormImovel from "@/components/admin/FormImovel";
import { useDados } from "@/components/Dados";

// /admin/imoveis/editar          → novo imóvel
// /admin/imoveis/editar?c=HV1001 → editar um imóvel
function Conteudo() {
  const codigo = useSearchParams().get("c");
  const { imoveis, carregado } = useDados();
  if (!codigo) return <FormImovel key="novo" />;
  if (!carregado) return null;
  const imovel = imoveis.find((i) => i.codigo === codigo);
  if (!imovel) return <p className="text-muted">Imóvel {codigo} não encontrado.</p>;
  return <FormImovel key={codigo} original={imovel} />;
}

export default function EditarImovel() {
  return (
    <Suspense fallback={null}>
      <Conteudo />
    </Suspense>
  );
}
