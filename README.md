# Site Helena Vasconcellos - Corretora de Imóveis

Site em Next.js + Tailwind, no estilo de portal imobiliário.

**Demonstração no ar:** https://marc0sx.github.io/helena-vasconcellos-imoveis/

A cada push na branch `main`, o GitHub Actions gera o site estático e publica no GitHub Pages (`.github/workflows/pages.yml`).

## Rodar no computador

```
npm install
npm run dev
```

Abra http://localhost:3000

## Onde alterar

| O quê | Arquivo |
| --- | --- |
| Cores da marca | `src/app/globals.css` (bloco `@theme`) |
| Nome, CRECI, WhatsApp, telefone, e-mail, redes sociais | `src/config/site.ts` |
| Imóveis e artigos de exemplo | `src/data/imoveis.ts` |
| Frase e foto do banner principal | `src/components/Hero.tsx` |
| Bairros dos links rápidos | `src/components/Regioes.tsx` |

## Painel da corretora (demonstração)

Em `/admin` (abre direto, sem login, por ser demonstração).
Nesta fase não há banco de dados: imóveis, contatos e banner ficam salvos **no navegador** (`src/components/Dados.tsx`),
por isso cada navegador tem a sua cópia. O botão "Restaurar demonstração" volta tudo ao início.

### Importar uma pasta inteira do Google Drive (opcional)

Links de **uma foto** do Drive já funcionam. Para colar o link de uma **pasta** e puxar todas as fotos:

1. No [Google Cloud](https://console.cloud.google.com/), crie um projeto, ative a **Google Drive API** e crie uma **chave de API**.
2. Restrinja a chave: só a Google Drive API e só o endereço do site (ex.: `https://marc0sx.github.io/*` e `http://localhost:3000/*`).
3. No computador: crie o arquivo `.env.local` com `NEXT_PUBLIC_GOOGLE_API_KEY=sua-chave`.
4. No GitHub: Settings → Secrets and variables → Actions → **Variables** → `GOOGLE_API_KEY` = sua chave.

A pasta e as fotos precisam estar compartilhadas como "Qualquer pessoa com o link".

## Próxima etapa

Banco de dados (Supabase) no lugar do armazenamento no navegador, se o projeto seguir.
O formato `Imovel` em `src/data/imoveis.ts` já é o mesmo que a tabela do banco vai ter.
