# UI Spec — Calculadora de Recursos Docker

| Campo | Valor |
|-------|-------|
| **Autor** | @ux-design-expert |
| **Versão** | 1.0 |
| **Data** | 28/05/2026 |
| **Base** | `PRD.md` v1.0 · `ARCHITECTURE.md` v1.0 |
| **Stack UI** | React 19 · Tailwind CSS 4 · Dark Mode fixo (MVP) |

---

## 1. Direção visual

### 1.1 Conceito — *Developer Terminal*

Interface escura inspirada em IDE/terminal: fundo profundo, superfícies em camadas, acento **ciano/elétrico** (Docker-adjacent), tipografia sans limpa e bloco de código com aparência de editor para o YAML. Transmite ferramenta técnica, não landing marketing.

### 1.2 Princípios

- **Clareza primeiro:** uma ação primária por zona (`Calcular`, `Copiar`).
- **Progressão vertical em mobile; duas colunas em desktop** — formulário à esquerda, métricas à direita, YAML em largura total abaixo.
- **Feedback imediato:** erros inline, estados vazios com CTA, confirmação de cópia/download.
- **Acessibilidade:** contraste AA em textos; foco visível; labels em todos os inputs.

---

## 2. Paleta de cores (Dark Mode)

### 2.1 Tokens semânticos

| Token | Hex | Uso Tailwind sugerido | Uso na UI |
|-------|-----|----------------------|-----------|
| `bg-base` | `#0b0f14` | `bg-[#0b0f14]` ou `@theme` | Fundo da página |
| `bg-surface` | `#12181f` | `bg-surface` | Cards, header, footer |
| `bg-elevated` | `#1a222c` | `bg-elevated` | Inputs, preview YAML |
| `bg-hover` | `#232d3b` | `hover:bg-hover` | Hover em cards/botões ghost |
| `border-subtle` | `#2a3544` | `border-border-subtle` | Divisores, bordas de card |
| `border-focus` | `#22d3ee` | `border-cyan-400` | Focus ring (input ativo) |
| `text-primary` | `#f1f5f9` | `text-slate-100` | Títulos, valores de métrica |
| `text-secondary` | `#94a3b8` | `text-slate-400` | Labels, hints |
| `text-muted` | `#64748b` | `text-slate-500` | Placeholder, disclaimer |
| `accent` | `#22d3ee` | `text-cyan-400` / `bg-cyan-400` | Links, botão primário, ícones ativos |
| `accent-hover` | `#06b6d4` | `bg-cyan-500` | Hover botão primário |
| `success` | `#34d399` | `text-emerald-400` | Toast copiado, validação OK |
| `warning` | `#fbbf24` | `text-amber-400` | Banner disclaimer |
| `error` | `#f87171` | `text-red-400` | Erros de validação |
| `metric-cpu` | `#a78bfa` | `text-violet-400` | Ícone/valor CPU |
| `metric-ram` | `#60a5fa` | `text-blue-400` | RAM |
| `metric-net` | `#34d399` | `text-emerald-400` | Banda |
| `metric-disk` | `#fb923c` | `text-orange-400` | Disco |
| `code-bg` | `#0d1117` | `bg-[#0d1117]` | Área do compose (estilo GitHub Dark) |
| `code-text` | `#e6edf3` | `text-[#e6edf3]` | Texto do YAML |

### 2.2 Implementação Tailwind CSS 4 (`src/index.css`)

```css
@import 'tailwindcss';

@theme {
  --color-surface: #12181f;
  --color-elevated: #1a222c;
  --color-hover: #232d3b;
  --color-border-subtle: #2a3544;
  --color-accent: #22d3ee;
  --color-accent-hover: #06b6d4;
  --font-mono: 'JetBrains Mono', 'Fira Code', ui-monospace, monospace;
}
```

**Fontes (Google Fonts no `index.html`):**
- **Sans:** `Inter` — UI geral
- **Mono:** `JetBrains Mono` — preview YAML e chips de preset

### 2.3 Elevação e bordas

- Cards: `bg-surface border border-border-subtle rounded-xl`
- Inputs: `bg-elevated border border-border-subtle rounded-lg focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20`
- Preview YAML: `bg-code-bg border border-border-subtle rounded-xl font-mono text-sm`

---

## 3. Layout e wireframes

### 3.1 Breakpoints

| Nome | Largura | Comportamento |
|------|---------|---------------|
| `mobile` | &lt; 768px | Coluna única: Form → Métricas → YAML |
| `desktop` | ≥ 768px | Grid 2 colunas (5/12 + 7/12); YAML full width abaixo |

### 3.2 Desktop (≥ 768px) — `HomePage`

```
┌──────────────────────────────────────────────────────────────────────────┐
│ HEADER: Logo + nav (Calculadora | Como funciona)                         │
├──────────────────────────────────────────────────────────────────────────┤
│ HERO (opcional, 1 linha): "Estime recursos e gere seu docker-compose"    │
├─────────────────────────────┬────────────────────────────────────────────┤
│ COLUNA ESQUERDA (~42%)      │ COLUNA DIREITA (~58%)                      │
│ ┌─────────────────────────┐ │ ┌──────────────────────────────────────────┐ │
│ │ CalculatorForm          │ │ │ ResultsPanel (grid 2x2 de MetricCards)   │ │
│ │ - PresetChips           │ │ │ [CPU] [RAM]                              │ │
│ │ - inputs                │ │ │ [Banda] [Disco]                          │ │
│ │ - Calcular | Limpar     │ │ │ + SafetyMarginBadge                      │ │
│ └─────────────────────────┘ │ └──────────────────────────────────────────┘ │
├─────────────────────────────┴────────────────────────────────────────────┤
│ LARGURA TOTAL                                                            │
│ ┌──────────────────────────────────────────────────────────────────────┐ │
│ │ ComposePreview                                                       │ │
│ │ - toolbar: título + Copiar + Baixar                                  │ │
│ │ - CodeBlock (yaml)                                                   │ │
│ └──────────────────────────────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────────────────┤
│ FOOTER: disclaimer + versão                                              │
└──────────────────────────────────────────────────────────────────────────┘
```

### 3.3 Mobile (&lt; 768px)

Ordem de leitura (top → bottom):

1. `CalculatorForm` (presets em scroll horizontal)
2. `ResultsPanel` (cards em 1 coluna, 4 empilhados)
3. `ComposePreview`
4. `Footer`

### 3.4 Página `HowItWorksPage` (`/como-funciona`)

- Mesmo header/footer
- Conteúdo: `ProseSection` com fórmulas em cards monospace
- Link de retorno: "Voltar à calculadora"

---

## 4. Máquina de estados da tela principal

```mermaid
stateDiagram-v2
  [*] --> idle: mount (preset api-leve)
  idle --> validating: submit Calcular
  validating --> error: validateInputs invalid
  validating --> calculated: valid
  error --> validating: submit again
  calculated --> validating: edit + Calcular
  idle --> idle: Limpar
  calculated --> idle: Limpar
  calculated --> copied: Copiar OK
  calculated --> downloaded: Baixar OK
  copied --> calculated: 2s timeout
  downloaded --> calculated: 2s timeout
```

| Estado global | `ResultsPanel` | `ComposePreview` | Ações |
|---------------|----------------|------------------|-------|
| `idle` | Placeholder vazio | Oculto ou skeleton | Form ativo |
| `validating` | — | — | Botão Calcular com spinner opcional |
| `error` | Oculto | Oculto | Erros inline no form |
| `calculated` | 4 métricas preenchidas | YAML visível | Copiar / Baixar ativos |
| `copied` | Mantém dados | Toast "Copiado!" | — |
| `downloaded` | Mantém dados | Toast "Download iniciado" | — |

---

## 5. Inventário de componentes

> Caminhos alinhados a `ARCHITECTURE.md`. Props em TypeScript para @dev.

---

### 5.1 Layout

#### `Header`

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|-----------|
| — | — | — | Sem props; usa `NavLink` interno |

**Estados:** link ativo `text-accent`, inativo `text-secondary`.

---

#### `Footer`

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|-----------|
| `version` | `string` | não | Default `"0.1.0"` |

**Conteúdo fixo:** disclaimer PRD §1.4 em `text-muted text-xs`.

---

### 5.2 Primitivos UI (`src/components/ui/`)

#### `Button`

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Estilo visual |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Padding |
| `disabled` | `boolean` | `false` | Desativa clique |
| `loading` | `boolean` | `false` | Exibe spinner, bloqueia ação |
| `leftIcon` | `ReactNode` | — | Ícone à esquerda |
| `children` | `ReactNode` | — | Label |
| `onClick` | `() => void` | — | Handler |
| `type` | `'button' \| 'submit'` | `'button'` | HTML type |
| `className` | `string` | — | Classes extras |

**Variantes visuais:**
- `primary`: `bg-accent text-slate-900 font-semibold hover:bg-accent-hover`
- `secondary`: `border border-border-subtle bg-elevated text-primary`
- `ghost`: `text-secondary hover:bg-hover`
- `danger`: `text-error border border-red-400/30` (não usado no MVP)

---

#### `Card`

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `title` | `string` | — | Cabeçalho opcional |
| `description` | `string` | — | Subtítulo |
| `children` | `ReactNode` | — | Conteúdo |
| `className` | `string` | — | Extensão |
| `padding` | `'sm' \| 'md' \| 'lg'` | `'md'` | `p-4` / `p-6` |

---

#### `Tooltip`

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `content` | `string` | — | Texto do tooltip (RF-15) |
| `children` | `ReactNode` | — | Trigger (ícone ?) |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | Posição |

**Comportamento:** hover + focus; `role="tooltip"`.

---

#### `Input` *(novo — primitivo)*

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `id` | `string` | — | Liga label |
| `label` | `string` | — | Texto visível |
| `type` | `'number' \| 'text'` | `'number'` | Input type |
| `value` | `number \| string` | — | Controlado |
| `onChange` | `(value: number) => void` | — | Handler |
| `unit` | `string` | — | Sufixo ex.: `req/s`, `KB` |
| `min` | `number` | — | HTML min |
| `max` | `number` | — | HTML max |
| `step` | `number` | — | step |
| `error` | `string` | — | Mensagem RF-09 |
| `hint` | `string` | — | Texto auxiliar |
| `disabled` | `boolean` | `false` | — |

**Estados visuais:** default | `error` (borda `border-red-400`) | `disabled` (opacidade 50%).

---

#### `Select` *(novo — primitivo)*

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `id` | `string` | — | — |
| `label` | `string` | — | — |
| `value` | `string` | — | — |
| `options` | `{ value: string; label: string }[]` | — | — |
| `onChange` | `(value: string) => void` | — | — |
| `error` | `string` | — | — |

---

#### `Checkbox` *(novo — primitivo)*

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `id` | `string` | — | — |
| `label` | `string` | — | — |
| `checked` | `boolean` | — | — |
| `onChange` | `(checked: boolean) => void` | — | — |
| `description` | `string` | — | Texto abaixo do label |

---

#### `PresetChips` *(novo)*

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `presets` | `{ id: PresetId; label: string }[]` | 3 presets PRD | Lista de chips |
| `activeId` | `PresetId \| null` | — | Chip selecionado |
| `onSelect` | `(id: PresetId) => void` | — | Aplica preset |

**Visual:** chips `rounded-full px-4 py-2`; ativo `bg-accent/20 border-accent text-accent`; inativo `bg-elevated border-border-subtle`.

---

#### `Toast` *(novo)*

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `message` | `string` | — | Texto |
| `variant` | `'success' \| 'info' \| 'error'` | `'info'` | Cor |
| `visible` | `boolean` | — | Controla render |
| `onDismiss` | `() => void` | — | Auto após 2s |

---

#### `EmptyState` *(novo)*

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `title` | `string` | — | Ex.: "Nenhum resultado ainda" |
| `description` | `string` | — | "Preencha o formulário e clique em Calcular" |
| `icon` | `ReactNode` | — | Opcional |

---

### 5.3 Calculadora (`src/components/calculator/`)

#### `CalculatorForm`

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|-----------|
| `input` | `CalculatorInput` | sim | Estado do formulário |
| `errors` | `Partial<Record<keyof CalculatorInput, string>>` | sim | Erros de validação |
| `activePreset` | `PresetId \| null` | sim | Preset visual ativo |
| `onInputChange` | `(patch: Partial<CalculatorInput>) => void` | sim | Atualiza campos |
| `onPresetSelect` | `(id: PresetId) => void` | sim | RF-02 |
| `onCalculate` | `() => void` | sim | Submit |
| `onReset` | `() => void` | sim | Limpar (RF-10) |
| `isCalculating` | `boolean` | não | Spinner no botão |

**Campos internos (ordem visual):**

1. `PresetChips` — API leve | API + DB | Worker  
2. `Input` — Requisições/s (`requestsPerSecond`)  
3. `Input` — Payload KB (`payloadKb`)  
4. `Input` — Réplicas (`replicas`)  
5. `Select` — Tipo de app (`appType`): API | Web estática | Worker  
6. `Checkbox` — Incluir banco PostgreSQL (`includeDatabase`)  
7. `Input` — Retention dias (`retentionDays`)  
8. Barra de ações: `Button` Calcular (primary) + Limpar (ghost)

**Estados:** `idle` | `hasErrors` (bordas vermelhas) | `submitting`.

---

#### `MetricCard` *(novo — filho de ResultsPanel)*

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|-----------|
| `metric` | `'cpu' \| 'ram' \| 'bandwidth' \| 'disk'` | sim | Define cor e ícone |
| `label` | `string` | sim | Ex.: "CPU" |
| `value` | `string` | sim | Ex.: "1.5 cores" |
| `tooltip` | `string` | sim | RF-15 |

---

#### `ResultsPanel`

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|-----------|
| `output` | `CalculatorOutput \| null` | sim | `null` = empty state |
| `status` | `'idle' \| 'calculated'` | sim | — |

**Filhos:** 4× `MetricCard` em grid `grid-cols-1 sm:grid-cols-2 gap-4`.

**Formatação de valores (@dev):**
- CPU: `{n} core(s)` — cor `metric-cpu`
- RAM: `{mb} MB` ou `{gb} GB` se ≥ 1024 — `metric-ram`
- Banda: `{n} Mbps` (1 decimal) — `metric-net`
- Disco: `{n} GB` — `metric-disk`

#### `SafetyMarginBadge` *(novo — dentro de ResultsPanel)*

| Prop | Tipo | Descrição |
|------|------|-----------|
| `margin` | `number` | Ex.: `1.2` → texto "+20% de folga" |

---

#### `ComposePreview`

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|-----------|
| `yaml` | `string \| null` | sim | Conteúdo; `null` oculta seção |
| `onCopy` | `() => void` | sim | RF-23 |
| `onDownload` | `() => void` | sim | RF-24 |
| `copyStatus` | `'idle' \| 'copied' \| 'error'` | sim | Feedback botão Copiar |
| `downloadStatus` | `'idle' \| 'downloaded'` | sim | Feedback Baixar |

**Layout interno:**
- Toolbar: título `docker-compose.yml` + `Button` Copiar (secondary) + `Button` Baixar (primary outline)
- `CodeBlock` — scroll horizontal, `max-h-96`, fonte mono

#### `CodeBlock` *(novo)*

| Prop | Tipo | Descrição |
|------|------|-----------|
| `code` | `string` | YAML |
| `language` | `string` | Default `yaml` |
| `maxHeight` | `string` | Default `max-h-96` |

---

### 5.4 Páginas (`src/pages/`)

#### `HomePage`

| Prop | Tipo | Descrição |
|------|------|-----------|
| — | — | Orquestra `useCalculator()` e compõe Form + Results + Compose |

**Composição:**

```tsx
// Pseudocódigo de composição
const { input, setInput, output, composeYaml, errors, applyPreset, calculate, reset } = useCalculator();

<HomePage>
  <PageTitle />
  <div className="grid md:grid-cols-12 gap-6">
    <CalculatorForm className="md:col-span-5" ... />
    <ResultsPanel className="md:col-span-7" output={output} />
  </div>
  <ComposePreview yaml={composeYaml} ... />
  <Toast ... />
</HomePage>
```

---

#### `HowItWorksPage`

| Prop | Tipo | Descrição |
|------|------|-----------|
| — | — | Estática; lista fórmulas PRD §7 em `Card`s |

**Seções:** Intro → Banda → RAM → CPU → Disco → Disclaimer.

---

### 5.5 Componentes auxiliares sugeridos

| Componente | Props principais | Uso |
|------------|------------------|-----|
| `PageTitle` | `title`, `subtitle?` | H1 da Home |
| `ProseSection` | `children` | Como funciona |
| `DisclaimerBanner` | — | Faixa `warning` abaixo do header (opcional, reforço RF-27) |

---

## 6. Copy e microtextos (pt-BR)

| Elemento | Texto |
|----------|-------|
| Título Home | Calculadora de Recursos Docker |
| Subtítulo | Estime CPU, RAM, banda e disco e gere um `docker-compose.yml` com limites sugeridos |
| CTA primário | Calcular recursos |
| CTA secundário | Limpar |
| Copiar | Copiar YAML |
| Baixar | Baixar arquivo |
| Toast copiado | YAML copiado para a área de transferência |
| Empty results | Preencha os parâmetros e clique em **Calcular recursos** |
| Tooltip CPU | Número de cores de CPU alocado por container (com margem de segurança) |
| Tooltip RAM | Memória RAM total estimada para todas as réplicas |
| Tooltip Banda | Taxa de transferência de rede estimada (saída) |
| Tooltip Disco | Espaço em disco para app, logs e banco (se habilitado) |

---

## 7. Acessibilidade e responsividade

| Requisito | Implementação |
|-----------|---------------|
| Labels | Todo `Input`/`Select` com `<label htmlFor>` |
| Focus | `focus-visible:ring-2 focus-visible:ring-cyan-400/50` |
| Contraste | Texto primary `#f1f5f9` sobre `#12181f` ≈ 12:1 |
| Teclado | Chips e botões focáveis; Enter no form dispara Calcular |
| Mobile | Área de toque mín. 44px em botões; chips com scroll horizontal |

---

## 8. Checklist de entrega para @dev

- [ ] Aplicar tokens `@theme` em `index.css`
- [ ] Trocar layout `App.tsx` / páginas para fundo `bg-base`
- [ ] Implementar primitivos: `Button`, `Card`, `Tooltip`, `Input`, `Select`, `Checkbox`
- [ ] Implementar `CalculatorForm` com todos os campos RF-02–10
- [ ] Implementar `ResultsPanel` + `MetricCard` + empty state
- [ ] Implementar `ComposePreview` + `CodeBlock` + clipboard/download
- [ ] Integrar `HowItWorksPage` com fórmulas
- [ ] Toast para estados `copied` / `downloaded`

---

## 9. Referência visual rápida (ASCII métricas)

```
┌─────────────────┐  ┌─────────────────┐
│ ⚡ CPU          │  │ 🧠 RAM          │
│ 1.25 cores      │  │ 512 MB          │
│ (? tooltip)     │  │                 │
└─────────────────┘  └─────────────────┘
┌─────────────────┐  ┌─────────────────┐
│ 🌐 Banda        │  │ 💾 Disco        │
│ 4.7 Mbps        │  │ 12 GB           │
└─────────────────┘  └─────────────────┘
        +20% de folga aplicada
```

---

*Spec pronta para @sm (stories por componente) e @dev (implementação).*
