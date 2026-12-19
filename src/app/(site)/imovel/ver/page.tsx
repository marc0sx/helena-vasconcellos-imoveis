"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DetalheImovel from "@/components/imovel/DetalheImovel";

// Página dos imóveis cadastrados pelo painel: /imovel/ver?c=HV6001
function Conteudo() {
  const codigo = useSearchParams().get("c") ?? "";
  return <DetalheImovel codigo={codigo} />;
}

export default function VerImovel() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <Conteudo />
    </Suspense>
  );
}
