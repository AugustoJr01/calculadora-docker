# Arquitetura — Calculadora de Recursos Docker

| Campo | Valor |
|-------|-------|
| **Autor** | @architect |
| **Versão** | 1.0 |
| **Data** | 28/05/2026 |
| **Base** | `PRD.md` v1.0 |

---

## 1. Decisão de stack

### 1.1 Opções avaliadas

| Critério | HTML + Tailwind (CDN) | React + Vite + Tailwind |
|----------|----------------------|-------------------------|
| Tempo até primeiro deploy | ⭐⭐⭐ Muito rápido | ⭐⭐ Setup inicial ~15 min |
| Deploy Vercel | ⭐⭐ Estático simples | ⭐⭐⭐ Nativo (build Vite) |
| Estado do formulário / RF-17 | ⭐ Manual (DOM) | ⭐⭐⭐ React state |
| Módulo de fórmulas (RNF-05) | ⭐ Script único | ⭐⭐⭐ TypeScript isolado |
| Rotas (Calculadora + Como funciona) | ⭐ Múltiplos HTML ou hash | ⭐⭐⭐ React Router |
| Manutenção pós-MVP | ⭐ Baixa | ⭐⭐⭐ Alta |
| Alinhamento acadêmico / portfolio | ⭐ OK | ⭐⭐⭐ Stack moderna usual |

### 1.2 Decisão: **React 19 + Vite 6 + TypeScript 5 + Tailwind CSS 4**

**Justificativa:** O PRD exige SPA com recálculo sem reload, múltiplas telas, validação, geração de YAML determinística e fórmulas centralizadas — tudo favorece um bundler leve com tipos. Vercel detecta Vite automaticamente (`npm run build` → `dist/`). Tailwind via `@tailwindcss/vite` evita CDN em produção e mantém classes utilitárias para o @ux-design-expert.

**Rejeitado para MVP:** HTML puro — válido como fallback didático, mas custo de manutenção sobe rápido com 28 RFs.

### 1.3 Stack detalhada

| Camada | Tecnologia | Versão alvo |
|--------|------------|-------------|
| Runtime UI | React | 19.x |
| Build | Vite | 6.x |
| Linguagem | TypeScript | 5.x |
| Estilo | Tailwind CSS | 4.x (`@tailwindcss/vite`) |
| Roteamento | react-router-dom | 7.x |
| Testes (pós-MVP / @qa) | Vitest | 3.x |
| Lint/format | ESLint + Prettier | opcional @dev |
| Deploy | Vercel | static output `dist` |
| CI local | Node 20 LTS | `.nvmrc` |

### 1.4 O que **não** entra na stack

- Backend / API (cálculo 100% client-side — RNF-06)
- Banco de dados
- Estado global (Redux/Zustand) — estado local + hook `useCalculator` basta no MVP
- Biblioteca YAML (`js-yaml`) — geração por **template string tipada** em `generateCompose.ts` (output controlado)

---

## 2. Arquitetura lógica

```mermaid
flowchart TB
  subgraph client [Browser — SPA]
    Pages[pages/]
    Components[components/]
    Hook[hooks/useCalculator]
    Validate[lib/validation]
    Formulas[lib/calculator/formulas]
    Compose[lib/compose/generateCompose]
    Pages --> Components
    Components --> Hook
    Hook --> Validate
    Hook --> Formulas
    Hook --> Compose
  end
  Vercel[Vercel CDN] --> client
```

**Fluxo de dados**

1. Usuário preenche `CalculatorForm` → estado em `useCalculator`
2. Submit → `validateInputs()` → se OK, `calculateResources()` + `generateCompose()`
3. Resultado → `ResultsPanel` + `ComposePreview`
4. Ações copiar/baixar → Clipboard API + `Blob` (sem servidor)

---

## 3. Estrutura de pastas (raiz do repositório)

```
calculadora-docker/
├── .github/                    # (opcional) CI — @devops
│   └── workflows/
│       └── ci.yml
├── public/                     # Assets estáticos (favicon, og-image)
│   └── favicon.svg
├── src/
│   ├── main.tsx                # Entry React + Router
│   ├── App.tsx                 # Layout raiz + rotas
│   ├── index.css               # @import "tailwindcss"
│   ├── vite-env.d.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx      # Disclaimer PRD
│   │   ├── calculator/
│   │   │   ├── CalculatorForm.tsx
│   │   │   ├── ResultsPanel.tsx
│   │   │   └── ComposePreview.tsx
│   │   └── ui/                 # Primitivos reutilizáveis (@ux)
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── Tooltip.tsx
│   ├── pages/
│   │   ├── HomePage.tsx        # Calculadora (RF-01–25)
│   │   └── HowItWorksPage.tsx  # RF-26
│   ├── lib/
│   │   ├── calculator/
│   │   │   ├── types.ts        # Input, Output, AppType, Preset
│   │   │   ├── formulas.ts     # Fórmulas PRD §7
│   │   │   └── index.ts        # calculateResources()
│   │   ├── compose/
│   │   │   └── generateCompose.ts
│   │   └── validation/
│   │       └── validateInputs.ts
│   ├── constants/
│   │   └── presets.ts          # api-leve, api-db, worker
│   └── hooks/
│       └── useCalculator.ts
├── .gitignore
├── .nvmrc                      # 20
├── index.html
├── package.json
├── PRD.md
├── ARCHITECTURE.md             # Este arquivo
├── AIOX-LOG.md
├── README.md
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vercel.json
└── vite.config.ts
```

---

## 4. Convenções

| Tópico | Convenção |
|--------|-----------|
| Componentes | PascalCase, um componente por arquivo |
| Lógica de negócio | Somente em `src/lib/**` — componentes não contêm fórmulas |
| Tipos | `src/lib/calculator/types.ts` — fonte única de verdade |
| Rotas | `/` = calculadora, `/como-funciona` = fórmulas |
| Idioma UI | pt-BR (strings inline no MVP; extrair para `locales/` se i18n futuro) |
| Compose | Versão `3.8`, `deploy.resources.limits` para serviço `app` |

---

## 5. Deploy (Vercel)

| Item | Valor |
|------|-------|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Rewrites | SPA fallback → `index.html` (`vercel.json`) |

**Comando local de preview:** `npm run build && npm run preview`

---

## 6. Contratos entre camadas (@dev)

### `CalculatorInput` (types.ts)

```ts
export type AppType = 'api' | 'web-estatica' | 'worker';
export type PresetId = 'api-leve' | 'api-db' | 'worker';

export interface CalculatorInput {
  requestsPerSecond: number;
  payloadKb: number;
  replicas: number;
  appType: AppType;
  includeDatabase: boolean;
  retentionDays: number;
}
```

### `CalculatorOutput` (types.ts)

```ts
export interface CalculatorOutput {
  cpuCores: number;
  ramMb: number;
  bandwidthMbps: number;
  diskGb: number;
  safetyMargin: number; // ex.: 1.2
}
```

### Funções públicas

- `calculateResources(input: CalculatorInput): CalculatorOutput`
- `generateCompose(input, output): string`
- `validateInputs(input): { valid: boolean; errors: Record<string, string> }`

---

## 7. Próximos agentes

| Agente | Ação |
|--------|------|
| @ux-design-expert | Wireframes alinhados a `HomePage` + componentes listados |
| @sm | Stories por pasta (`lib/calculator`, `ComposePreview`, etc.) |
| @po | Aprovar PRD + esta arquitetura |
| @dev | `npm install` → implementar stubs em `src/` |
| @devops | Conectar repo à Vercel, validar rewrite SPA |

---

*Stack congelada para MVP. Mudanças exigem bump de versão neste documento.*
