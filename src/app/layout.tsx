import type { Metadata } from "next";
import { Outfit, Dancing_Script } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { FavoritosProvider } from "@/components/Favoritos";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const script = Dancing_Script({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-dancing" });

export const metadata: Metadata = {
  title: `${site.nome} | Compre e alugue imóveis com quem entende`,
  description: `${site.nome}, ${site.descricaoCurta.toLowerCase()}. Lançamentos, imóveis prontos e para alugar com atendimento personalizado.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${script.variable}`}>
      <body className="font-sans">
        <FavoritosProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFlutuante />
          <CookieBanner />
        </FavoritosProvider>
      </body>
    </html>
  );
}
