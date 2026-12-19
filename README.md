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

## Próxima etapa

Painel administrativo com banco de dados para cadastrar imóveis, fotos e artigos.
O formato `Imovel` em `src/data/imoveis.ts` já é o mesmo que a tabela do banco vai ter.
