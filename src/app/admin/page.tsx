"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Demonstração: sem tela de login, /admin abre direto o painel.
// (Na versão final, com banco de dados, o login volta aqui.)
export default function Admin() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/admin/painel");
  }, [router]);
  return null;
}
