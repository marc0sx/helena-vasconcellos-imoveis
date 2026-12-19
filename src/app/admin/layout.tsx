import type { Metadata } from "next";
import PainelShell from "@/components/admin/PainelShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Painel | ${site.nome}`,
  robots: { index: false, follow: false },
};

export default function LayoutAdmin({ children }: { children: React.ReactNode }) {
  return <PainelShell>{children}</PainelShell>;
}
