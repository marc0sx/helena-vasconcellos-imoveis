import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";

export default function LayoutSite({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFlutuante />
      <CookieBanner />
    </>
  );
}
