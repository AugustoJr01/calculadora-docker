# Calculadora de Recursos Docker

Ferramenta web para estimar CPU, RAM, banda e armazenamento com base na carga da aplicação e gerar um `docker-compose.yml` com limites sugeridos.

## Documentação do projeto

| Documento | Descrição |
|-----------|-----------|
| [PRD.md](./PRD.md) | Requisitos de produto (@pm) |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Stack e estrutura (@architect) |
| [AIOX-LOG.md](./AIOX-LOG.md) | Log do fluxo AIOX |

## Stack

React 19 · Vite 6 · TypeScript 5 · Tailwind CSS 4 · React Router 7

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

Configurado para [Vercel](https://vercel.com) (output: `dist`, SPA rewrite em `vercel.json`).
