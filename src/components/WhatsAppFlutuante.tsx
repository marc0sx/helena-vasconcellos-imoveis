"use client";

import { usePathname } from "next/navigation";
import { linkWhatsApp } from "@/config/site";
import { WhatsApp } from "./IconesSociais";

export default function WhatsAppFlutuante() {
  // Na página do imóvel já existem botões de WhatsApp (formulário e barra do celular)
  if (usePathname().startsWith("/imovel/")) return null;

  return (
    <a
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <WhatsApp className="h-7 w-7" />
    </a>
  );
}
