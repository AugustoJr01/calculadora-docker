# AIOX Log — Calculadora de Recursos Docker

## @aiox-master
**Pergunta:** Como iniciar o desafio de UI com AIOX para criar uma Calculadora de Recursos Docker?
**Resposta resumida:** Fase 0: definir escopo MVP (1 serviço, 4 métricas, compose básico), critérios de sucesso e fórmulas documentadas. Próximo agente: @architect (stack + estrutura). Depois @ux-design-expert → @sm → @po → @dev (YOLO no MVP) → @qa → @devops. Não codar antes do spec aprovado pelo PO.

## @pm
**PRD:** `PRD.md` v1.0
**Escopo MVP:** Formulário (req/s, payload, réplicas, tipo, DB opcional) → estimativas CPU/RAM/banda/disco → docker-compose.yml (copiar/baixar). Presets: api-leve, api-db, worker.
**Próximo agente:** @architect (stack) → @ux-design-expert → @sm (stories a partir dos RF) → @po (aprovar PRD)

## @architect
**Decisão de stack:** React 19 + Vite 6 + TypeScript 5 + Tailwind CSS 4 + React Router 7. Cálculo 100% client-side (sem backend). Deploy: Vercel (`dist`, `vercel.json` SPA rewrite).
**Alternativa rejeitada:** HTML puro + Tailwind CDN (rápido, porém pior para SPA, rotas e módulo de fórmulas).
**Doc:** `ARCHITECTURE.md` v1.0
**Estrutura:** `src/{components,pages,lib,constants,hooks}`, `public/`, configs na raiz (`vite.config.ts`, `package.json`, `vercel.json`).
**Próximo agente:** @ux-design-expert (wireframes) → @sm → @po → @dev (`npm install` + implementar UI)

## @ux-design-expert
**Spec gerada:** `UI-SPEC.md` v1.0
**Vibe:** Dark Mode developer terminal — fundo `#0b0f14`, acento ciano `#22d3ee`, métricas com cores semânticas (violet/blue/emerald/orange).
**Layout:** Desktop: form esquerda (5/12) + métricas direita (7/12); YAML full width abaixo. Mobile: form → métricas → YAML (stack).
**Componentes:** Button, Card, Tooltip, Input, Select, Checkbox, PresetChips, CalculatorForm, MetricCard, ResultsPanel, ComposePreview, CodeBlock, Toast, EmptyState (+ Header/Footer).
**Próximo agente:** @sm (stories por componente/RF) → @po → @dev

## @sm
**Stories criadas:**
- Story 1: Calcular recursos a partir do formulário (validação + resultados + limpar)
- Story 2: Gerar e disponibilizar `docker-compose.yml` (preview + copiar + baixar + DB opcional + determinismo)
- Story 3: Dark Mode + página “Como funciona” (fórmulas + disclaimer)
**Doc:** `STORIES.md`

## @po
**Veredicto:** GO [8.5/10]
**Justificativa:** PRD + arquitetura + UI spec estão coerentes entre si e viraram stories implementáveis com critérios Dado/Quando/Então. Principais riscos remanescentes: validação do YAML na prática com a versão do Docker Compose do ambiente da faculdade e alinhamento final do copy/tooltip com o professor. Nada bloqueante para iniciar @dev após instalar Node/npm.

## @dev
**Modo usado:** YOLO
**Arquivos criados:** `src/components/ui/Input.tsx`, `src/components/ui/Select.tsx`, `src/components/ui/Checkbox.tsx`
**Arquivos implementados/atualizados:** `src/components/ui/Button.tsx`, `src/components/ui/Card.tsx`, `src/components/ui/Tooltip.tsx`, `src/components/calculator/CalculatorForm.tsx`, `src/components/calculator/ResultsPanel.tsx`, `src/components/calculator/ComposePreview.tsx`, `src/pages/HomePage.tsx`, `src/pages/HowItWorksPage.tsx`, `src/hooks/useCalculator.ts`, `src/lib/compose/generateCompose.ts`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`, `src/App.tsx`, `src/index.css`, `index.html`
**Entrega:** Calculadora funcional com formulario completo, resultados, geracao/copia/download de `docker-compose.yml` e historico persistido no `localStorage` (ultimos 10 calculos com restauracao).
**Hotfix QA (itens 1-3):** `historyHydrated` evita persistir `[]` antes da hidratação; `Number.isFinite()` em `validateInputs` + campo vazio/invalido no `Input`; `restoreHistoryItem` zera `activePreset` para `null`.

## @qa
**Rodada:** 2 (revalidação pós-hotfix @dev)
**Veredicto:** PASS
**Build:** `npm run build` OK (tsc + vite)
**Hotfix validado:**
1. ✅ **localStorage race** — `historyHydrated` bloqueia persistência até hidratação; histórico não é mais sobrescrito com `[]` no mount.
2. ✅ **Validação numérica** — `Input` trata vazio/inválido; `validateInputs` usa `Number.isFinite()` + inteiros para réplicas/dias.
3. ✅ **activePreset no histórico** — `restoreHistoryItem` define `setActivePreset(null)`; chips consistentes com dados restaurados.
**Débito técnico aceitável (pós-MVP):**
4. `deploy.resources` no Compose (efetivo apenas em Swarm; documentar na demo).
5. Toast de confirmação no download do YAML.
6. Layout mobile do histórico em telas muito estreitas.
7. Validação de schema do `localStorage` em runtime.
8. Tokens semânticos completos do `UI-SPEC` no `@theme`.
**Recomendação:** liberado para @devops.

## @devops
**Plataforma:** Vercel (React + Vite, output `dist`, SPA rewrite em `vercel.json`)
**Comandos de deploy (rodar no terminal do Cursor, PowerShell):**
```powershell
cd c:\Users\augus\calculadora-docker
npm install
npm run build
npx vercel login
npx vercel
npx vercel --prod
```
**Notas:** na 1ª vez do `npx vercel`, aceite linkar o projeto; confirme Build=`npm run build` e Output=`dist` se perguntado. Preview: URL `.vercel.app` sem `--prod`; produção: `npx vercel --prod`.
**URL final:** _(cole aqui após o deploy, ex.: https://calculadora-docker.vercel.app)_

## Reflexão

<!--Gostei da capacidade do @qa de identificar uma race condition real no localStorage e falhas de NaN na validação antes mesmo do deploy. Trabalhar no modo YOLO com o @dev poupou muito tempo no desenvolvimento frontend, mas a configuração de infraestrutura local e o PATH do ambiente foram os pontos onde gastei mais tempo para destravar. Se fosse fazer diferente, teria validado as ferramentas de CLI do ecossistema logo no início do fluxo.-->