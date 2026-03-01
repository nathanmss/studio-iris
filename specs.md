# Studio Iris Damasceno - specs.md

## Progress Tracker

- Projeto: Studio Iris Damasceno
- Origem da base: app gerado no Replit (pasta original `Beauty-Marketplace`)
- Ambiente-alvo: code-server na VPS, Codex CLI no terminal, deploy via Coolify
- Stack atual encontrada: React + TypeScript + Vite + Wouter + TanStack Query + Tailwind + Express + Drizzle + PostgreSQL
- Estado atual da base: M0 concluido; base saneada para execucao local/VPS, com auth legado do Replit ainda ativo (migracao planejada no M1)
- Milestone atual: M0 - Saneamento da base e bootstrap local
- Tarefa atual: aguardando aprovacao para iniciar M1 (substituicao do auth Replit por auth local)
- Proximo passo: iniciar M1 removendo `server/replit_integrations/*` da arquitetura ativa e implementando fluxo de login local
- Nao iniciar automaticamente o proximo milestone sem aprovacao do usuario

### Run / Build / Deploy

- Desenvolvimento: `npm install && npm run dev`
- Validacao de tipos: `npm run check`
- Build: `npm run build`
- Start de producao: `npm run start`
- Banco: `npm run db:push`

### Variaveis de ambiente minimas

- `DATABASE_URL`
- `SESSION_SECRET`
- `NODE_ENV`
- Futuro (se usar cookies/sessao com dominio): `APP_URL` ou equivalente

### Providers e ferramentas configuradas

- Editor: code-server
- Agente de execucao: Codex CLI
- Deploy: Coolify
- Consulta de documentacao obrigatoria: Context7 MCP

### Checklist macro de milestones

- [x] M0 - Saneamento da base e bootstrap local
- [ ] M1 - Substituicao total do auth do Replit por auth local
- [ ] M2 - Modelo de agenda real por profissional
- [ ] M3 - Booking publico funcional com disponibilidade real
- [ ] M4 - Dashboard interno funcional (agenda, clientes, financeiro, historico)
- [ ] M5 - Alertas e retencao
- [ ] M6 - PWA real e instalavel
- [ ] M7 - Hardening para deploy no Coolify

### Decision Log

- A base do Replit sera tratada como fundacao inicial, nao como produto final pronto.
- O auth OIDC do Replit sera removido completamente; o projeto passara a usar auth local com usuario master seed.
- O booking publico deve consultar disponibilidade real, nao arrays mockados de horario.
- O historico da cliente sera derivado inicialmente dos atendimentos/agendamentos concluidos (MVP), sem criar um modulo paralelo desnecessario na primeira iteracao.
- A aplicacao precisa continuar mobile-first e com suporte forte a notebook.
- `vite.config.ts` foi normalizado para configuracao padrao com `react()` sem plugins `@replit/*`, mantendo compatibilidade local e de VPS.
- Dependencias `@replit/*` foram removidas de `package.json`/`package-lock.json`; `openid-client` foi mantido temporariamente por dependencia direta do auth legado (M1).
- Correcao minima de tipagem aplicada para fechar o gate `npm run check` do M0, sem alterar regra de negocio.
- Repositorio git reinicializado localmente apos remocao do `.git` herdado, com `origin` apontando para `https://github.com/nathanmss/studio-iris.git`.

### Known Issues (auditados na base atual)

1. Auth preso ao Replit (`server/replit_integrations/*`, `/api/login`, OIDC).
2. PWA inexistente de fato (sem manifest, sem service worker, sem icones PWA).
3. Agenda por profissional ainda nao existe no schema.
4. Booking usa horarios mockados e nao valida conflitos reais.
5. Opcao "Sem preferencia" quebra por usar `0` como valor falsy.
6. Rotas `/app/agenda` e `/app/financeiro` sao placeholders.
7. Falta tela `/app/clientes/:id` com historico.
8. Cliente e recriado a cada novo agendamento; falta upsert por WhatsApp.
9. APIs estao sem autorizacao robusta por role.
10. A base depende de `DATABASE_URL`; sem isso nao sobe.
11. Existem arquivos e dependencias especificos do Replit no repositorio.

### Session Log

- Sessao 1: auditoria inicial da base gerada pelo Replit concluida; definidos milestones e correcoes estruturais obrigatorias.
- Sessao 2: arquivo `studio-iris.zip` extraido para a pasta raiz com remocao do prefixo `Beauty-Marketplace/`; `.zip` removido e estrutura principal validada.
- Sessao 3: M0 iniciado conforme `codex-exec-plan.md`; removidos `.git`, `.replit`, `.local/` e `attached_assets/`; criado `.env.example` e `README.md`; limpeza de plugins `@replit/*` no Vite e package manifests; `npm install`/`npm run check` bloqueados por indisponibilidade de rede (DNS `EAI_AGAIN`).
- Sessao 4: validacao do M0 concluida com `npm install` e `npm run check` OK; ajustes minimos de tipagem em booking/alerts; repositorio git inicializado e `origin` configurado para `https://github.com/nathanmss/studio-iris.git`.

---

## 1. Visao do produto

Studio Iris Damasceno e uma plataforma de salao de beleza com duas frentes integradas:

1. **Landing page publica** para apresentacao, servicos, precos, galeria e conversao.
2. **Sistema interno** para agendamento, operacao do salao, clientes, historico, alertas e financeiro basico.

O sistema precisa funcionar bem em **celular e notebook**, com UX mobile-first e suporte real a **PWA instalavel**.

---

## 2. Objetivo do MVP funcional

Entregar uma primeira versao realmente usavel que permita:

- apresentar o salao online com visual premium
- receber agendamentos pelo fluxo publico
- permitir agendamento manual pelo usuario master
- controlar disponibilidade real por profissional
- cadastrar clientes de forma enxuta
- manter historico capilar por atendimentos concluidos
- calcular comissao e repasse por servico
- gerar alertas de retorno e mensagens sugeridas para WhatsApp

Nao faz parte do MVP inicial:

- integracao real com API do WhatsApp
- pagamento online
- multiunidade
- automacoes complexas de marketing

---

## 3. Auditoria da base atual

### O que ja veio aproveitavel

- Estrutura full-stack separada em `client/`, `server/`, `shared/`
- Layout e identidade visual iniciais da landing page
- CRUDs basicos para servicos, clientes e profissionais
- Schema inicial com `employees`, `services`, `clients`, `appointments`
- Estatisticas basicas de financeiro e alertas via backend

### O que impede o uso real hoje

- Auth atrelado ao Replit
- Falta de modelo de disponibilidade por profissional
- Booking com horarios mockados
- Placeholders em agenda e financeiro
- Sem fluxo consistente para concluir/cancelar atendimento
- Sem tela de historico por cliente
- Sem PWA real
- Sem protecao por permissao nas rotas internas

---

## 4. Requisitos funcionais consolidados

### 4.1 Landing page publica

Deve conter:

- Hero com CTA forte: `Agende seu horario`
- Apresentacao do Studio Iris Damasceno
- Servicos prestados
- Tabela/faixa de precos
- Galeria visual
- Depoimentos
- Contato (WhatsApp, Instagram, endereco, horario)
- CTA final

### 4.2 Perfis de usuario

#### Master

- acesso total ao painel
- cria/edita/remove funcionarios
- configura servicos e precos
- agenda manualmente
- ve todas as agendas e clientes
- acessa financeiro e alertas
- configura disponibilidade propria

#### Funcionario

- acessa apenas suas informacoes operacionais
- gerencia propria disponibilidade
- visualiza seus atendimentos
- marca atendimento como concluido/cancelado quando permitido
- consulta dados essenciais das clientes atendidas por ele

### 4.3 Cadastro de cliente (MVP enxuto)

Campos:

- `nome`
- `whatsapp`
- `tipoDeCabelo` (opcional)
- `observacoes` (opcional, curta)

Regra:

- cliente deve ser identificado por WhatsApp para evitar duplicidade
- no booking, usar **upsert** por WhatsApp (buscar existente e atualizar se necessario)

### 4.4 Historico da cliente

No MVP, o historico pode derivar de agendamentos concluidos.

Cada item deve exibir:

- data
- servico
- profissional
- valor
- descricao/observacao opcional

### 4.5 Agenda por profissional

Cada profissional deve ter:

- dias da semana disponiveis
- janelas de horario por dia
- bloqueios manuais
- folgas ou indisponibilidades por data
- duracao dos servicos considerada no calculo dos slots

O booking publico deve mostrar apenas slots validos com base em:

- disponibilidade do profissional
- conflitos com agendamentos existentes
- status do profissional (ativo/inativo)

### 4.6 Booking publico

Fluxo:

1. escolher servico
2. escolher profissional ou `qualquer disponivel`
3. escolher data
4. escolher horario valido
5. informar dados basicos
6. confirmar

Regras:

- sem horarios fixos mockados
- `qualquer disponivel` deve procurar o primeiro slot valido entre profissionais elegiveis
- nao permitir sobreposicao de horarios
- snapshot de valor e percentual de comissao no agendamento

### 4.7 Agendamento manual

O master deve conseguir:

- agendar para clientes por WhatsApp/Instagram/telefone/presencial
- editar horario
- mudar profissional
- cancelar
- concluir atendimento

### 4.8 Financeiro basico

Ao concluir um atendimento:

- registrar valor do servico
- percentual de comissao
- valor do profissional
- valor do salao

Regras:

- se o atendimento for do dono/master, recebe 100% (ou uma regra explicita de dono, se desejado)
- se for funcionario, usar o percentual configurado no cadastro

### 4.9 Alertas e retencao

Gerar alertas internos com base no ultimo atendimento concluido por cliente + servico.

Exemplos:

- hidratacao apos 30/60 dias
- coloracao apos 30/45 dias
- mechas apos 60/90/120 dias
- protocolo capilar conforme configuracao do servico

Cada alerta deve sugerir uma mensagem copiavel para WhatsApp.

---

## 5. Requisitos tecnicos e de arquitetura

### 5.1 Stack-alvo

Manter e consolidar o que a base ja usa:

- Frontend: React + TypeScript + Vite
- UI: Tailwind + componentes existentes
- Roteamento: Wouter (pode permanecer, desde que a estrutura fique clara)
- Data fetching: TanStack Query
- Backend: Express
- ORM: Drizzle
- Banco: PostgreSQL

### 5.2 Estrutura-alvo de modulos

- `client/`
  - `src/pages/public`
  - `src/pages/auth`
  - `src/pages/dashboard`
  - `src/components`
  - `src/hooks`
  - `src/lib`
- `server/`
  - `auth`
  - `routes`
  - `services`
  - `middleware`
  - `db`
- `shared/`
  - `schema.ts`
  - contratos e tipos

### 5.3 Rotas de UI desejadas

Publicas:

- `/`
- `/agendamento`
- `/login`

Internas:

- `/app`
- `/app/agenda`
- `/app/clientes`
- `/app/clientes/:id`
- `/app/servicos`
- `/app/profissionais`
- `/app/financeiro`
- `/app/alertas`
- `/app/configuracoes`

### 5.4 Rotas de API desejadas (alto nivel)

- `/api/auth/*`
- `/api/users/*`
- `/api/employees/*`
- `/api/services/*`
- `/api/clients/*`
- `/api/appointments/*`
- `/api/availability/*`
- `/api/stats/financial`
- `/api/stats/alerts`

---

## 6. Ajustes obrigatorios no modelo de dados

### 6.1 Tabelas existentes a manter/adaptar

- `users`
- `roles`
- `employees`
- `services`
- `clients`
- `appointments`

### 6.2 Tabelas novas recomendadas

#### `employee_availability`

Sugestao de campos:

- `id`
- `employeeId`
- `weekday` (0-6 ou 1-7)
- `startTime` (HH:mm)
- `endTime` (HH:mm)
- `isActive`

#### `employee_time_off`

Para folgas, ferias, bloqueios pontuais.

Campos:

- `id`
- `employeeId`
- `date`
- `startTime` (opcional)
- `endTime` (opcional)
- `reason` (opcional)

#### Opcional futuro: `message_templates`

No MVP, pode ficar apenas em logica de frontend/backend sem tabela propria.

### 6.3 Ajustes em `clients`

- criar unicidade logica por WhatsApp (idealmente com indice unico apos normalizacao)
- padronizar numero antes de salvar

### 6.4 Ajustes em `appointments`

Manter campos atuais e garantir:

- status controlado por enum/logica (`scheduled`, `completed`, `cancelled`)
- update seguro para concluir/cancelar
- uso de `notes` para observacao do atendimento quando necessario

---

## 7. Auth e autorizacao

### 7.1 Decisao obrigatoria

Remover completamente:

- `server/replit_integrations/*`
- login via `/api/login` do Replit
- dependencia operacional de `REPL_ID` / OIDC do Replit

### 7.2 Modelo novo

Implementar auth local com:

- login por email + senha
- hash seguro de senha
- sessao com cookie ou JWT (preferencia: sessao simples se quiser manter fluxo mais parecido com app interno)
- seed do usuario master inicial

### 7.3 Autorizacao por role

Criar middlewares para:

- usuario autenticado
- usuario master
- usuario funcionario autenticado

Regras:

- CRUDs administrativos sensiveis: master
- operacoes pessoais do funcionario: somente dono do proprio recurso quando aplicavel

---

## 8. PWA (obrigatorio)

A base atual nao implementa PWA de verdade.

Implementar:

- `manifest.webmanifest`
- icones ao menos `192x192` e `512x512`
- `theme-color`
- metadados mobile no `index.html`
- service worker
- estrategia minima de cache para app shell
- comportamento instalavel em Android e desktop

Objetivo:

- cliente consegue instalar para acessar booking
- dono consegue instalar para usar o painel como app

---

## 9. Qualidade minima para considerar funcional

O app so pode ser considerado funcional quando:

1. roda fora do Replit
2. auth local funciona
3. booking cria agendamento real sem duplicar cliente indevidamente
4. disponibilidade por profissional controla os horarios exibidos
5. agendamentos podem ser concluido/cancelados
6. historico da cliente e visivel
7. financeiro exibe dados reais de atendimentos concluidos
8. alertas usam dados reais
9. PWA instala corretamente
10. build e start funcionam no Coolify

---

## 10. Estrategia de execucao recomendada

A implementacao deve seguir o arquivo `milestones.md`.

Regra operacional:

- executar um milestone por vez
- marcar tarefas apenas quando validadas
- atualizar o Progress Tracker ao fim de cada sessao
- nao iniciar o milestone seguinte sem aprovacao do usuario
