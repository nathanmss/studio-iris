# AGENTS.md

Este projeto segue o mesmo padrao operacional dos projetos anteriores do usuario.

Se voce for um agente trabalhando neste repositorio (Codex CLI ou outro agente de implementacao), siga estas regras sem excecao.

---

## 1. Ordem obrigatoria de leitura

Antes de escrever, editar ou remover qualquer codigo:

1. **Abra e leia `specs.md` primeiro.**
2. Depois leia `milestones.md`.
3. Leia o `Progress Tracker` no topo de `specs.md`.
4. Execute apenas o que estiver alinhado com o **Milestone atual**, a **Tarefa atual** e o **Proximo passo**.

Se houver conflito entre arquivos:

- `specs.md` manda
- `milestones.md` detalha a execucao
- este `AGENTS.md` define o comportamento operacional do agente

---

## 2. Consulta obrigatoria ao Context7 MCP

**Sempre consulte o MCP do Context7 antes de implementar algo relevante.**

Isso e obrigatorio principalmente para:

- React
- Vite
- Tailwind
- TanStack Query
- Wouter (ou qualquer ajuste de roteamento)
- Express
- Drizzle ORM
- PostgreSQL
- PWA (manifest, service worker, installability)
- autenticacao e middlewares

Regras:

- Nao assumir APIs por memoria quando a implementacao depender de comportamento especifico de biblioteca.
- Se estiver mexendo em algo critico de framework, consulte o Context7 primeiro.
- Se houver duvida sobre a melhor pratica atual, consulte o Context7 antes de codar.

---

## 3. Escopo de trabalho por sessao

Trabalhe **um milestone por vez** e, dentro dele, **uma tarefa por vez**.

Regras:

- Nao atacar varios milestones simultaneamente.
- Nao iniciar o proximo milestone automaticamente.
- Nao fazer refatoracoes amplas fora do escopo atual.
- Nao "aproveitar embalo" para mudar coisas nao pedidas.

Fluxo correto:

1. Ler `specs.md`
2. Identificar `Milestone atual`
3. Executar o `Proximo passo`
4. Validar o que foi alterado
5. Atualizar `Progress Tracker`
6. Parar e aguardar a proxima orientacao do usuario

---

## 4. Regras de implementacao

### 4.1 Prioridade

Sempre priorize:

1. funcionalidade real
2. consistencia com a regra de negocio
3. estabilidade
4. legibilidade
5. polish visual

### 4.2 Mudancas devem ser minimas e conscientes

Antes de editar:

- leia os arquivos relacionados
- identifique o ponto minimo de mudanca
- preserve o que ja esta bom
- evite reescrever modulos inteiros sem necessidade

### 4.3 Nao quebrar o que ja funciona

Ao alterar um fluxo:

- validar impacto colateral
- manter contratos de dados coerentes
- revisar hooks, components e rotas afetados

### 4.4 Sem dependencias ocultas do Replit

Este projeto deve rodar fora do Replit.

Portanto:

- nao reintroduzir auth OIDC do Replit
- nao depender de `REPL_ID`
- nao depender de arquivos `.replit`
- nao depender de comportamento especifico da plataforma Replit

---

## 5. Regras especificas deste projeto

### 5.1 Booking

A logica central deste app e a disponibilidade real por profissional.

Logo:

- nao usar horarios mockados fixos em producao
- nao exibir slot sem validacao real
- nao permitir conflito entre atendimentos
- `Qualquer disponivel` deve ser tratado corretamente

### 5.2 Clientes

- o WhatsApp e o identificador pratico principal no MVP
- evitar duplicidade de cliente
- preferir upsert/busca por WhatsApp antes de criar novo cadastro

### 5.3 Historico

- no MVP, o historico da cliente pode vir dos atendimentos concluidos
- nao criar complexidade desnecessaria se o dado ja pode ser derivado da tabela de agendamentos

### 5.4 Financeiro

- calcular sempre a partir de dados reais
- usar snapshot de valor e percentual salvos no agendamento
- nao depender de recalculo com base em cadastro atual se isso puder distorcer historico

### 5.5 PWA

PWA e requisito obrigatorio.

- nao considerar a feature pronta sem manifest + service worker + icones + validacao de instalacao

---

## 6. Validacao obrigatoria apos cada lote de mudancas

Sempre que concluir um lote relevante de edicoes:

1. Rode `npm run check`
2. Se a mudanca afetar runtime, valide tambem o fluxo impactado
3. Se alterar UI, revise em viewport mobile e desktop
4. Se alterar schema, valide impacto em `db:push` e tipos compartilhados

Se algo falhar:

- corrija antes de encerrar a sessao
- documente o problema em `Known Issues` se nao der para concluir totalmente

---

## 7. Atualizacao obrigatoria do Progress Tracker

Ao fim de cada sessao, atualize `specs.md`.

Atualize obrigatoriamente:

- `Milestone atual`
- `Tarefa atual`
- `Proximo passo`
- checklist macro (marcando o que foi concluido)
- `Decision Log`
- `Known Issues` (se houver)
- `Session Log` (append-only, sem apagar entradas antigas)

Importante:

- o `Session Log` e cumulativo
- o `Decision Log` deve registrar decisoes tecnicas relevantes
- nao apagar historico anterior

---

## 8. Comportamento esperado no code-server + Codex CLI

Este projeto sera desenvolvido em:

- code-server
- terminal com Codex CLI
- VPS
- deploy via Coolify

Portanto o agente deve:

- assumir ambiente Linux
- manter instrucoes e scripts simples
- evitar passos que dependam de interface grafica externa
- preferir comandos objetivos e reprodutiveis
- documentar envs e scripts de forma clara

Nao faca:

- commits automaticos sem o usuario pedir
- mudancas destrutivas sem necessidade
- upgrades aleatorios de dependencias fora de escopo

---

## 9. Regra de parada

Quando concluir a tarefa atual:

- valide
- atualize `specs.md`
- resuma o que foi feito
- informe o proximo passo recomendado
- **pare**

Nao continue para o proximo milestone sem aprovacao explicita do usuario.

---

## 10. Resumo operacional curto

Sempre:

- ler `specs.md` primeiro
- consultar Context7 MCP
- executar uma tarefa por vez
- validar com `npm run check`
- atualizar `Progress Tracker`
- parar ao concluir

