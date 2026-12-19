import Link from "next/link";
import Hero from "@/components/Hero";
import SecaoImoveis from "@/components/SecaoImoveis";
import Financiamento from "@/components/Financiamento";
import Explore from "@/components/Explore";
import Regioes from "@/components/Regioes";
import Servicos from "@/components/Servicos";
import { porSecao } from "@/data/imoveis";

export default function Home() {
  return (
    <>
      <Hero />
      <SecaoImoveis titulo="Recém-Lançados" imoveis={porSecao("recem-lancados")} />
      <SecaoImoveis titulo="Lançamentos" imoveis={porSecao("lancamentos")} />
      <SecaoImoveis titulo="Breves Lançamentos" imoveis={porSecao("breves-lancamentos")} />
      <SecaoImoveis titulo="Prontos para morar" imoveis={porSecao("destaques")} />
      <div className="mt-8 flex justify-center">
        <Link
          href="/imoveis?finalidade=venda"
          className="rounded-lg border border-brand px-8 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
        >
          Ver todos os imóveis
        </Link>
      </div>
      <Financiamento />
      <Explore />
      <Regioes />
      <Servicos />
    </>
  );
}
