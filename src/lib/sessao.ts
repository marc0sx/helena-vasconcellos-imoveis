// Login de DEMONSTRAÇÃO: não é seguro de verdade (fica no navegador).
// Com o Supabase, o login passa a ser feito pelo Supabase Auth.
export const ACESSO_DEMO = { email: "helena@demo.com", senha: "demo123" };

const CHAVE = "hv:admin-logado";

export const estaLogado = () => typeof window !== "undefined" && localStorage.getItem(CHAVE) === "1";
export const entrar = () => localStorage.setItem(CHAVE, "1");
export const sair = () => localStorage.removeItem(CHAVE);
