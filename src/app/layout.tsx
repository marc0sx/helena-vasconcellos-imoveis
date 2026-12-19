import type { Metadata } from "next";
import { Outfit, Dancing_Script } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { FavoritosProvider } from "@/components/Favoritos";
import { DadosProvider } from "@/components/Dados";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const script = Dancing_Script({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-dancing" });

export const metadata: Metadata = {
  title: `${site.nome} | Compre e alugue imóveis com quem entende`,
  description: `${site.nome}, ${site.descricaoCurta.toLowerCase()}. Lançamentos, imóveis prontos e para alugar com atendimento personalizado.`,
};

// Layout base de todas as páginas. O topo e o rodapé do site ficam em (site)/layout.tsx;
// o painel tem o próprio layout em admin/layout.tsx.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${script.variable}`}>
      <body className="font-sans">
        <DadosProvider>
          <FavoritosProvider>{children}</FavoritosProvider>
        </DadosProvider>
      </body>
    </html>
  );
}
