# User Stories — Calculadora de Recursos Docker (MVP)

Autor: @sm  
Base: `PRD.md` v1.0 · `UI-SPEC.md` v1.0  
Data: 28/05/2026

---

## Story 1 — Calcular recursos a partir do formulário

**Como** dev em formação  
**Quero** informar carga e perfil da aplicação em um formulário  
**Para** receber estimativas de CPU, RAM, banda e disco de forma clara

### Escopo
- Formulário controlado (preset + campos numéricos + tipo + DB + retention)
- Validações inline em pt-BR
- Ação **Calcular recursos** que preenche o painel de métricas

### Critérios de aceitação (Dado/Quando/Então)

1. **Preset inicial**
   - **Dado que** abri a página da Calculadora
   - **Quando** a interface é carregada
   - **Então** o preset **API leve** deve estar selecionado e os campos devem estar pré-preenchidos com seus valores default

2. **Validação bloqueia cálculo**
   - **Dado que** informei `req/s` fora do intervalo permitido (ex.: 0 ou 200000)
   - **Quando** clico em **Calcular recursos**
   - **Então** devo ver uma mensagem de erro no campo
   - **E então** o painel de resultados não deve exibir métricas calculadas
   - **E então** o preview do `docker-compose.yml` não deve ser exibido

3. **Cálculo com sucesso**
   - **Dado que** todos os campos obrigatórios estão válidos
   - **Quando** clico em **Calcular recursos**
   - **Então** devo ver quatro cards de resultado preenchidos (CPU, RAM, Banda, Disco)
   - **E então** cada card deve mostrar valor numérico e unidade correta (cores, MB/GB, Mbps, GB)
   - **E então** deve aparecer um indicador de margem de segurança aplicada (ex.: “+20% de folga”)

4. **Limpar restaura estado**
   - **Dado que** já calculei resultados
   - **Quando** clico em **Limpar**
   - **Então** os campos voltam aos valores do preset inicial
   - **E então** os resultados e o YAML voltam ao estado vazio/placeholder

---

## Story 2 — Gerar, visualizar e copiar/baixar `docker-compose.yml`

**Como** dev em formação  
**Quero** obter um `docker-compose.yml` com limites de recursos sugeridos  
**Para** usar como ponto de partida no meu projeto com Docker Compose

### Escopo
- Preview do YAML em bloco monospace (estilo editor)
- Botões **Copiar YAML** e **Baixar arquivo**
- Output determinístico para os mesmos inputs

### Critérios de aceitação (Dado/Quando/Então)

1. **Exibir preview após cálculo**
   - **Dado que** preenchi o formulário com valores válidos
   - **Quando** clico em **Calcular recursos**
   - **Então** devo ver a seção `docker-compose.yml` com um preview do YAML
   - **E então** o preview deve conter um serviço `app`
   - **E então** o YAML deve incluir limites de CPU e memória coerentes com as métricas exibidas

2. **Incluir DB opcional**
   - **Dado que** marquei “Incluir banco PostgreSQL”
   - **Quando** clico em **Calcular recursos**
   - **Então** o YAML gerado deve conter um serviço `db` e um volume associado
   - **E então** o serviço `app` deve ter `depends_on` apontando para `db`

3. **Copiar para área de transferência**
   - **Dado que** o preview do YAML está visível
   - **Quando** clico em **Copiar YAML**
   - **Então** o conteúdo do YAML deve ser copiado para a área de transferência
   - **E então** devo ver um toast de sucesso (“YAML copiado…”)

4. **Baixar arquivo**
   - **Dado que** o preview do YAML está visível
   - **Quando** clico em **Baixar arquivo**
   - **Então** deve iniciar o download de um arquivo chamado `docker-compose.yml`
   - **E então** devo ver um feedback de download iniciado

5. **Determinismo**
   - **Dado que** informei o mesmo conjunto de inputs duas vezes
   - **Quando** clico em **Calcular recursos** em ambas
   - **Então** o YAML resultante deve ser exatamente igual (mesma ordenação e formatação)

---

## Story 3 — Dark Mode e navegação “Como funciona”

**Como** usuário da ferramenta  
**Quero** uma interface dark e uma página “Como funciona”  
**Para** entender rapidamente as métricas e confiar nas estimativas

### Escopo
- Dark mode fixo (MVP) com tokens do `UI-SPEC.md`
- Navegação `/` ↔ `/como-funciona`
- Seção com fórmulas e disclaimer (PRD §1.4, RF-26, RF-27)

### Critérios de aceitação (Dado/Quando/Então)

1. **Tema dark consistente**
   - **Dado que** estou na aplicação
   - **Quando** navego entre as páginas
   - **Então** o tema dark deve permanecer consistente (mesmas cores de fundo, texto e acento)

2. **Acesso às fórmulas**
   - **Dado que** estou na Calculadora
   - **Quando** clico em “Como funciona”
   - **Então** devo ser levado à página `/como-funciona`
   - **E então** devo ver a explicação das fórmulas (CPU, RAM, Banda, Disco) em linguagem pt-BR

3. **Disclaimer sempre visível**
   - **Dado que** estou em qualquer página
   - **Quando** olho o rodapé
   - **Então** devo ver o disclaimer de que as estimativas são heurísticas/educacionais

