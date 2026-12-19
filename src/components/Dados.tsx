"use client";

// "Banco de dados" da DEMONSTRAÇÃO: tudo fica salvo no navegador (IndexedDB),
// sem servidor. Cada navegador tem a sua cópia. Quando o projeto for para o
// Supabase, só este arquivo precisa trocar: as telas usam as mesmas funções.

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { estadoInicial, VERSAO_DADOS, type Estado, type FotoBanner, type Lead } from "@/data/demo";
import type { Imovel } from "@/data/imoveis";

const BANCO = "helena-vasconcellos-demo";
const LOJA = "dados";
const CHAVE = "estado";

function abrirBanco(): Promise<IDBDatabase> {
  return new Promise((ok, falha) => {
    const req = indexedDB.open(BANCO, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(LOJA);
    req.onsuccess = () => ok(req.result);
    req.onerror = () => falha(req.error);
  });
}

async function ler(): Promise<Estado | null> {
  const db = await abrirBanco();
  return new Promise((ok, falha) => {
    const req = db.transaction(LOJA, "readonly").objectStore(LOJA).get(CHAVE);
    req.onsuccess = () => ok((req.result as Estado) ?? null);
    req.onerror = () => falha(req.error);
  });
}

async function gravar(estado: Estado) {
  const db = await abrirBanco();
  return new Promise<void>((ok, falha) => {
    const tx = db.transaction(LOJA, "readwrite");
    tx.objectStore(LOJA).put(estado, CHAVE);
    tx.oncomplete = () => ok();
    tx.onerror = () => falha(tx.error);
  });
}

type Ctx = {
  carregado: boolean;
  imoveis: Imovel[]; // todos, inclusive ocultos (painel)
  imoveisPublicos: Imovel[]; // só os publicados (site)
  leads: Lead[];
  banner: FotoBanner[];
  salvarImovel: (i: Imovel) => Promise<void>;
  excluirImovel: (codigo: string) => Promise<void>;
  proximoCodigo: () => string;
  adicionarLead: (l: Omit<Lead, "id" | "recebidoEm" | "status">) => Promise<void>;
  atualizarLead: (id: string, mudancas: Partial<Lead>) => Promise<void>;
  excluirLead: (id: string) => Promise<void>;
  salvarBanner: (fotos: FotoBanner[]) => Promise<void>;
  restaurarDemonstracao: () => Promise<void>;
};

const DadosContext = createContext<Ctx | null>(null);

export function DadosProvider({ children }: { children: React.ReactNode }) {
  // Começa com os dados de exemplo (é o que vai no HTML gerado) e, ao abrir,
  // troca pelo que estiver salvo neste navegador.
  const [estado, setEstado] = useState<Estado>(estadoInicial);
  const [carregado, setCarregado] = useState(false);
  const atual = useRef(estado);
  const canal = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    let ativo = true;
    const recarregar = () =>
      ler()
        .then((salvo) => {
          if (!ativo) return;
          if (salvo && salvo.versao === VERSAO_DADOS) {
            atual.current = salvo;
            setEstado(salvo);
          }
        })
        .catch(() => {})
        .finally(() => ativo && setCarregado(true));
    recarregar();
    // Painel aberto numa aba e site em outra: a outra aba se atualiza sozinha
    if ("BroadcastChannel" in window) {
      canal.current = new BroadcastChannel(BANCO);
      canal.current.onmessage = () => recarregar();
    }
    return () => {
      ativo = false;
      canal.current?.close();
    };
  }, []);

  const mudar = useCallback(async (fn: (e: Estado) => Estado) => {
    const novo = fn(atual.current);
    atual.current = novo;
    setEstado(novo);
    try {
      await gravar(novo);
      canal.current?.postMessage("mudou");
    } catch {
      alert("Não foi possível salvar neste navegador. Verifique se ele não está em modo anônimo.");
    }
  }, []);

  const valor = useMemo<Ctx>(
    () => ({
      carregado,
      imoveis: estado.imoveis,
      imoveisPublicos: estado.imoveis.filter((i) => i.ativo !== false),
      leads: estado.leads,
      banner: estado.banner,
      salvarImovel: (i) =>
        mudar((e) => {
          const existe = e.imoveis.some((x) => x.codigo === i.codigo);
          return { ...e, imoveis: existe ? e.imoveis.map((x) => (x.codigo === i.codigo ? i : x)) : [i, ...e.imoveis] };
        }),
      excluirImovel: (codigo) => mudar((e) => ({ ...e, imoveis: e.imoveis.filter((x) => x.codigo !== codigo) })),
      proximoCodigo: () => {
        const numeros = atual.current.imoveis.map((i) => Number(i.codigo.replace(/\D/g, "")) || 0);
        return `HV${Math.max(6000, ...numeros) + 1}`;
      },
      adicionarLead: (l) =>
        mudar((e) => ({
          ...e,
          leads: [{ ...l, id: `lead-${Date.now()}`, recebidoEm: new Date().toISOString(), status: "novo" }, ...e.leads],
        })),
      atualizarLead: (id, mudancas) => mudar((e) => ({ ...e, leads: e.leads.map((l) => (l.id === id ? { ...l, ...mudancas } : l)) })),
      excluirLead: (id) => mudar((e) => ({ ...e, leads: e.leads.filter((l) => l.id !== id) })),
      salvarBanner: (fotos) => mudar((e) => ({ ...e, banner: fotos })),
      restaurarDemonstracao: () => mudar(() => estadoInicial()),
    }),
    [estado, carregado, mudar],
  );

  return <DadosContext.Provider value={valor}>{children}</DadosContext.Provider>;
}

export function useDados() {
  const ctx = useContext(DadosContext);
  if (!ctx) throw new Error("useDados precisa estar dentro de DadosProvider");
  return ctx;
}
