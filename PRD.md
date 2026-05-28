# PRD — Calculadora de Recursos Docker

| Campo | Valor |
|-------|-------|
| **Produto** | Calculadora de Recursos Docker |
| **Versão do documento** | 1.0 |
| **Autor** | @pm |
| **Status** | Rascunho para revisão (@po) |
| **Data** | 28/05/2026 |
| **Projeto** | UI com AIOX — entrega acadêmica |

---

## 1. Visão e contexto

### 1.1 Problema

Desenvolvedores que montam ambientes locais ou de homologação com Docker Compose frequentemente definem limites de CPU, memória, rede e disco de forma arbitrária. Isso gera containers subdimensionados (instabilidade) ou superdimensionados (desperdício de recursos na máquina ou no cluster).

### 1.2 Solução proposta

Uma aplicação web (**Calculadora de Recursos Docker**) que recebe parâmetros de carga e perfil da aplicação, estima recursos necessários e gera um arquivo **`docker-compose.yml`** pronto para copiar ou baixar, com limites de recursos já sugeridos.

### 1.3 Declaração de valor

> *"Em poucos minutos, estimo CPU, RAM, banda e armazenamento a partir do meu tráfego esperado e obtenho um docker-compose.yml customizado para começar com limites razoáveis."*

### 1.4 Disclaimer (obrigatório na UI)

As estimativas são **educacionais e heurísticas**. Não substituem monitoramento real (Prometheus, cAdvisor, métricas de cloud). O usuário deve validar em ambiente de teste antes de produção.

---

## 2. Objetivos e métricas de sucesso

### 2.1 Objetivos do MVP

| ID | Objetivo |
|----|----------|
| O1 | Permitir que o usuário informe carga e perfil da aplicação em um único fluxo, sem cadastro |
| O2 | Exibir estimativas claras de CPU, RAM, banda e armazenamento |
| O3 | Gerar `docker-compose.yml` válido sintaticamente, com limites de recursos aplicados |
| O4 | Entregar experiência compreensível para demo acadêmica (≤ 3 minutos) |

### 2.2 Métricas de sucesso (critérios gerais)

| Métrica | Meta MVP |
|---------|----------|
| Tempo para primeira estimativa | ≤ 2 minutos (usuário novo) |
| Taxa de YAML válido | 100% dos cenários de preset e 95% dos cenários customizados passam em `docker compose config` |
| Compreensão | 80% dos testadores (amostra em sala) explicam o que cada métrica significa após usar a ferramenta |
| Demo acadêmica | Fluxo completo (input → resultado → copiar YAML) em ≤ 3 minutos |

---

## 3. Personas e usuários-alvo

### 3.1 Persona primária — Dev em formação / júnior

- **Perfil:** Estudante ou desenvolvedor júnior que usa Docker Compose no dia a dia acadêmico ou em projetos pessoais.
- **Necessidade:** Ponto de partida para `deploy.resources` sem ler documentação extensa.
- **Frustração:** Não sabe traduzir "100 req/s" em megabytes de RAM.

### 3.2 Persona secundária — Professor / avaliador

- **Perfil:** Avalia o projeto na faculdade.
- **Necessidade:** Ver racional técnico (fórmulas documentadas), fluxo coerente e artefato gerado utilizável.

---

## 4. Escopo do produto

### 4.1 Dentro do escopo (MVP — v1.0)

- Formulário web com inputs de carga e perfil
- Cálculo client-side (ou API mínima) das 4 métricas: **CPU, RAM, banda, armazenamento**
- Painel de resultados com valores, unidades e breve explicação
- Geração de **`docker-compose.yml`** para **um serviço principal** (+ serviço opcional de banco, se perfil exigir)
- Ações: **Copiar** e **Baixar** o YAML
- Presets de cenário (ex.: API leve, API + PostgreSQL, worker)
- Página ou seção "Como calculamos" (transparência das fórmulas)
- Layout responsivo (desktop prioritário; mobile usável)

### 4.2 Fora do escopo (v1.0)

- Autenticação e contas de usuário
- Salvamento de cenários na nuvem
- Integração com Docker Hub, AWS, GCP ou Kubernetes
- Monitoramento em tempo real ou importação de métricas reais
- Multi-tenant, billing ou otimização de custo em cloud
- Suporte a Swarm/K8s manifests (apenas Compose no MVP)
- Validação automática executando `docker compose up` no servidor

### 4.3 Roadmap futuro (pós-MVP, referência)

- Múltiplos serviços no mesmo compose com balanceamento de carga
- Histórico local de cenários (localStorage)
- Export para `.env` e override files
- Modo "refinar com métricas reais" (input manual pós-teste de carga)

---

## 5. Jornada do usuário (fluxo principal)

```mermaid
flowchart TD
  A[Landing / Calculadora] --> B[Escolher preset ou modo customizado]
  B --> C[Preencher inputs de carga]
  C --> D[Clicar Calcular]
  D --> E[Ver painel CPU / RAM / Banda / Disco]
  E --> F[Revisar preview do docker-compose.yml]
  F --> G{Satisfeito?}
  G -->|Não| C
  G -->|Sim| H[Copiar ou Baixar YAML]
  H --> I[Usar no projeto local]
```

---

## 6. Requisitos funcionais

### 6.1 Módulo — Entrada de dados (formulário)

| ID | Requisito | Prioridade | Detalhe |
|----|-----------|------------|---------|
| RF-01 | O sistema deve exibir um formulário principal na tela inicial | Must | Sem login |
| RF-02 | O usuário deve selecionar um **preset de cenário** | Must | Valores: `api-leve`, `api-db`, `worker` |
| RF-03 | O usuário deve informar **requisições por segundo** (req/s) | Must | Numérico, inteiro, faixa: 1–100.000 |
| RF-04 | O usuário deve informar **tamanho médio do payload** | Must | Numérico em KB, faixa: 0,1–10.240 KB |
| RF-05 | O usuário deve informar **número de réplicas** | Must | Inteiro, faixa: 1–50 |
| RF-06 | O usuário deve selecionar **tipo de aplicação** | Must | Enum: `api`, `web-estatica`, `worker` |
| RF-07 | O usuário deve indicar se há **banco de dados no compose** | Should | Checkbox; se marcado, incluir serviço `db` no YAML |
| RF-08 | O usuário deve informar **retention de logs/dados** (dias) para estimativa de disco | Should | Inteiro, faixa: 1–365; default: 7 |
| RF-09 | O sistema deve validar inputs antes de calcular | Must | Mensagens inline em português; bloquear cálculo se inválido |
| RF-10 | O sistema deve oferecer botão **Calcular** e **Limpar formulário** | Must | Limpar restaura defaults do preset |

### 6.2 Módulo — Cálculo e resultados

| ID | Requisito | Prioridade | Detalhe |
|----|-----------|------------|---------|
| RF-11 | Ao calcular, o sistema deve exibir **CPU estimada** | Must | Unidade: cores (ex.: 0,5, 1, 2); mínimo exibido: 0,25 |
| RF-12 | O sistema deve exibir **RAM estimada** | Must | Unidade: MB ou GB (auto-escala se ≥ 1024 MB) |
| RF-13 | O sistema deve exibir **banda estimada** | Must | Unidade: Mbps |
| RF-14 | O sistema deve exibir **armazenamento estimado** | Must | Unidade: GB |
| RF-15 | Cada métrica deve ter **tooltip ou texto auxiliar** explicando o que representa | Should | 1–2 frases, linguagem acessível |
| RF-16 | O sistema deve exibir **margem de segurança aplicada** | Should | Ex.: "Inclui +20% de folga" |
| RF-17 | O sistema deve recalcular ao alterar inputs e clicar Calcular novamente | Must | Sem reload completo da página (SPA) |

### 6.3 Módulo — Geração docker-compose.yml

| ID | Requisito | Prioridade | Detalhe |
|----|-----------|------------|---------|
| RF-18 | O sistema deve gerar `docker-compose.yml` após cálculo bem-sucedido | Must | Versão compose: 3.8+ |
| RF-19 | O YAML deve incluir serviço `app` com **image placeholder** editável | Must | Ex.: `myapp:latest` |
| RF-20 | O YAML deve definir **limites de recursos** coerentes com a estimativa | Must | `deploy.resources.limits` (cpus, memory) ou equivalente documentado |
| RF-21 | Se banco selecionado, incluir serviço `db` (PostgreSQL 16) com volume e limites próprios | Should | Limites derivados de preset DB |
| RF-22 | O sistema deve exibir **preview syntax-highlighted** do YAML | Should | Área somente leitura |
| RF-23 | O usuário deve poder **copiar** o YAML para a área de transferência | Must | Feedback visual "Copiado!" |
| RF-24 | O usuário deve poder **baixar** `docker-compose.yml` | Must | Download via blob no browser |
| RF-25 | O YAML gerado deve ser **determinístico** para os mesmos inputs | Must | Mesmo input → mesmo output |

### 6.4 Módulo — Transparência e conteúdo

| ID | Requisito | Prioridade | Detalhe |
|----|-----------|------------|---------|
| RF-26 | O sistema deve ter seção **"Como calculamos"** | Must | Fórmulas e constantes usadas no MVP |
| RF-27 | O sistema deve exibir **disclaimer** de estimativa educacional | Must | Footer ou banner fixo |
| RF-28 | O sistema deve permitir navegação mínima: Calculadora + Sobre/Como funciona | Could | Header simples |

---

## 7. Modelo de cálculo (requisitos de negócio — MVP)

> Valores e constantes sujeitos a validação técnica pelo @architect. Objetivo: consistência e explicabilidade, não precisão de produção.

### 7.1 Variáveis de entrada

| Variável | Símbolo | Unidade |
|----------|---------|---------|
| Requisições por segundo | `R` | req/s |
| Payload médio | `P` | KB |
| Réplicas | `N` | inteiro |
| Tipo de app | `T` | enum (fator) |
| Retention | `D` | dias |
| Banco no compose | `DB` | boolean |

### 7.2 Fórmulas heurísticas (v1)

**Banda (Mbps)**  
`bandwidth = (R × P × 8) / 1024 × 1,2`  
*(tráfego de saída aproximado, com 20% de folga)*

**RAM por réplica (MB)**  
`ram_base` por tipo: `api=128`, `web-estatica=64`, `worker=256`  
`ram_req = ram_base + (R × P × 0,05)`  
`ram_total = ram_req × N × 1,2`

**CPU (cores)**  
`cpu = max(0,25, (R / 500) × fator_T) × N × 1,2`  
Fatores: `api=1,0`, `web-estatica=0,5`, `worker=1,5`

**Armazenamento (GB)**  
`disk_app = 1 + (R × 0,001 × D)`  
`disk_db = DB ? (2 + R × 0,01 × D) : 0`  
`disk_total = (disk_app + disk_db) × 1,2`

### 7.3 Arredondamentos exibidos

- CPU: arredondar para múltiplos de 0,25 cores  
- RAM: inteiro em MB (&lt; 1024) ou 1 casa decimal em GB  
- Banda: 1 casa decimal em Mbps  
- Disco: inteiro em GB (mínimo 1 GB)

---

## 8. Especificação de interface (comportamento esperado)

### 8.1 Layout da tela principal

| Zona | Conteúdo |
|------|----------|
| **Header** | Nome do produto, link "Como calculamos" |
| **Coluna esquerda (ou topo em mobile)** | Formulário de inputs |
| **Coluna direita (ou abaixo)** | Cards de resultado (CPU, RAM, Banda, Disco) |
| **Área inferior** | Preview do `docker-compose.yml` + botões Copiar / Baixar |
| **Footer** | Disclaimer + versão |

### 8.2 Estados da interface

| Estado | Comportamento |
|--------|---------------|
| Inicial | Preset `api-leve` pré-preenchido; resultados vazios ou placeholder |
| Validando | Bordas/ mensagens em campos inválidos |
| Calculado | Cards preenchidos + YAML visível |
| Erro | Mensagem amigável; não gerar YAML |
| Copiado / Baixado | Toast ou label temporário de confirmação |

### 8.3 Presets (valores default)

| Preset | R | P (KB) | N | Tipo | DB |
|--------|---|--------|---|------|-----|
| API leve | 50 | 10 | 1 | api | não |
| API + DB | 200 | 25 | 2 | api | sim |
| Worker | 20 | 100 | 1 | worker | não |

---

## 9. Requisitos não funcionais

| ID | Categoria | Requisito |
|----|-----------|-----------|
| RNF-01 | Performance | Cálculo e renderização do YAML &lt; 500 ms no client |
| RNF-02 | Compatibilidade | Chrome, Firefox, Edge (últimas 2 versões); responsivo ≥ 360px |
| RNF-03 | Acessibilidade | Labels associados a inputs; contraste WCAG AA onde possível |
| RNF-04 | i18n | Interface em português (BR) no MVP |
| RNF-05 | Manutenibilidade | Fórmulas centralizadas em módulo único (`calculator.ts` ou equivalente) |
| RNF-06 | Segurança | Sem coleta de PII; sem execução de YAML no servidor |
| RNF-07 | Legal/educacional | Disclaimer visível em toda sessão |

---

## 10. Critérios de aceite gerais (Definition of Done — produto)

1. Usuário consegue completar o fluxo **preset → calcular → copiar YAML** sem documentação externa.
2. Todos os campos obrigatórios possuem validação com mensagem em português.
3. As quatro métricas aparecem após cálculo, com unidades corretas.
4. O arquivo baixado se chama `docker-compose.yml` e é UTF-8.
5. YAML gerado nos três presets passa em `docker compose config` (validação manual @qa).
6. Seção "Como calculamos" descreve as mesmas fórmulas implementadas no código.
7. Demo acadêmica completa em ≤ 3 minutos.
8. @po registra veredicto no `AIOX-LOG.md` antes do @dev iniciar implementação.

---

## 11. Dependências e riscos

| Risco | Impacto | Mitigação |
|-------|---------|-----------|
| Fórmulas imprecisas para cargas reais | Médio | Disclaimer + documentação; ajuste de constantes pós-feedback |
| Diferença Compose v2 vs v3 em limites | Médio | @architect define sintaxe suportada; @qa valida com versão do professor |
| Escopo creep (multi-serviço, K8s) | Alto | PRD congela MVP; backlog explícito pós-v1 |
| Prazo acadêmico | Alto | Priorizar Must; adiar Could |

---

## 12. Backlog resumido por prioridade (MoSCoW)

| Prioridade | Itens |
|------------|-------|
| **Must** | RF-01 a RF-06, RF-09 a RF-15, RF-17 a RF-21, RF-23 a RF-27 |
| **Should** | RF-07, RF-08, RF-15, RF-16, RF-21, RF-22 |
| **Could** | RF-28 |
| **Won't (v1)** | Auth, cloud, K8s, métricas reais importadas |

---

## 13. Aprovações

| Papel | Nome | Status | Data |
|-------|------|--------|------|
| @pm | — | ✅ PRD v1.0 entregue | 28/05/2026 |
| @po | — | ⏳ Pendente | — |
| @architect | — | ⏳ Pendente (stack) | — |

---

## 14. Próximos passos no fluxo AIOX

1. **@architect** — Definir stack (React/Vite, etc.) e estrutura de pastas alinhada ao PRD  
2. **@ux-design-expert** — Wireframes e spec visual com base na seção 8  
3. **@sm** — Quebrar RF em user stories com critérios de aceite  
4. **@po** — Revisar PRD e emitir veredicto  
5. **@dev** — Implementação do MVP  

---

*Documento vivo. Alterações de escopo exigem nova versão do PRD e registro no `AIOX-LOG.md`.*
