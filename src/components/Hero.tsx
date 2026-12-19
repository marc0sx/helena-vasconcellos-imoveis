import Busca from "./Busca";
import HeroFotos from "./HeroFotos";

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[360px] overflow-hidden bg-brand md:h-[340px]">
        {/* Fotos que trocam sozinhas (lado direito no desktop) */}
        <HeroFotos />

        {/* Forma diagonal na cor da marca */}
        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H50C52.5 38 56.5 70 62 100H0Z" fill="var(--color-brand)" />
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand/90 via-brand/60 to-brand/5 md:hidden" aria-hidden="true" />

        {/* Selo */}
        <div className="absolute left-[calc(50%-58px)] top-9 hidden h-[104px] w-[104px] flex-col items-center justify-center rounded-full border-2 border-gold/70 bg-brand-dark/55 text-center text-white shadow-lg backdrop-blur-sm lg:flex">
          <span className="text-[26px] font-semibold leading-none tracking-wider text-gold">HV</span>
          <span className="mt-1 text-[10px] uppercase leading-tight tracking-wider text-white/90">
            Atendimento
            <br />
            personalizado
          </span>
        </div>

        {/* Texto */}
        <div className="relative mx-auto h-full max-w-6xl px-6">
          <div className="pt-10 [text-shadow:0_2px_12px_rgba(0,0,0,0.35)] md:max-w-[40%] md:pt-11 md:[text-shadow:none] lg:pl-6">
            <h1 className="text-[34px] font-medium leading-[1.08] tracking-tight text-white md:text-[36px] lg:text-[42px]">
              Cada imóvel
              <br />
              guarda uma
              <br />
              história.
            </h1>
            <p className="mt-1 font-script text-[40px] font-bold leading-tight text-gold md:text-[42px] lg:text-[52px]">A sua começa aqui.</p>
          </div>
        </div>
      </div>

      {/* Caixa de busca sobreposta */}
      <div className="relative z-10 -mt-16 px-4 sm:px-6">
        <Busca />
      </div>
    </section>
  );
}
