"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { Monograma } from "@/components/Logo";
import { ACESSO_DEMO, entrar, estaLogado } from "@/lib/sessao";
import { site } from "@/config/site";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (estaLogado()) router.replace("/admin/painel");
  }, [router]);

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim().toLowerCase() !== ACESSO_DEMO.email || senha !== ACESSO_DEMO.senha) {
      setErro("E-mail ou senha incorretos.");
      return;
    }
    entrar();
    router.replace("/admin/painel");
  }

  function preencherDemo() {
    setEmail(ACESSO_DEMO.email);
    setSenha(ACESSO_DEMO.senha);
    setErro("");
  }

  const campo = "w-full rounded-lg border border-line px-3.5 py-3 text-base outline-none transition focus:border-brand sm:text-sm";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-dark via-brand to-brand-dark px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center text-center text-white">
          <Monograma className="h-16 w-16 rounded-2xl shadow-lg" />
          <h1 className="mt-4 text-2xl font-semibold">{site.nome}</h1>
          <p className="text-sm text-white/70">Painel da corretora</p>
        </div>

        <form onSubmit={enviar} className="space-y-4 rounded-2xl bg-white p-6 shadow-2xl">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink">
              E-mail
            </label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" className={campo} />
          </div>
          <div>
            <label htmlFor="senha" className="mb-1 block text-sm font-medium text-ink">
              Senha
            </label>
            <input id="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="current-password" className={campo} />
          </div>
          {erro && <p className="text-sm text-red-600">{erro}</p>}
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3 font-semibold text-white transition hover:bg-brand-dark">
            <Lock className="h-4 w-4" /> Entrar
          </button>

          <div className="rounded-lg bg-gold-soft p-3 text-[13px] text-[#6d5420]">
            <p className="font-semibold">Acesso de demonstração</p>
            <p>
              E-mail: {ACESSO_DEMO.email}
              <br />
              Senha: {ACESSO_DEMO.senha}
            </p>
            <button type="button" onClick={preencherDemo} className="mt-1 font-semibold text-brand underline underline-offset-2">
              Preencher para mim
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-white/70">
          <Link href="/" className="underline underline-offset-2 hover:text-white">
            Voltar para o site
          </Link>
        </p>
      </div>
    </div>
  );
}
