# Studio Iris Damasceno - milestones.md

Este arquivo quebra a finalizacao do projeto em milestones executaveis no fluxo code-server + Codex CLI.

Regra geral:

- Trabalhar **um milestone por vez**.
- Nao pular etapas estruturais.
- Nao iniciar o milestone seguinte sem aprovacao do usuario.
- Ao fim de cada sessao, atualizar o `Progress Tracker` em `specs.md`.

---

## M0 - Saneamento da base e bootstrap local

### Objetivo
Remover acoplamentos do Replit e deixar a base pronta para evolucao local/servidor.

### Tarefas
- [ ] Remover `.git` herdado do zip
- [ ] Remover `.replit`
- [ ] Remover `.local/`
- [ ] Remover `attached_assets/`
- [ ] Renomear a pasta/projeto para um nome coerente (`studio-iris`)
- [ ] Revisar `package.json` e identificar dependencias Replit desnecessarias
- [ ] Validar `npm install`
- [ ] Validar `npm run check`
- [ ] Documentar bootstrap local e variaveis `.env.example`

### Criterio de conclusao
A base sobe localmente sem depender do ambiente do Replit e com instrucoes minimas de bootstrap claras.

---

## M1 - Substituicao total do auth do Replit por auth local

### Objetivo
Trocar completamente o auth OIDC do Replit por um fluxo proprio e controlado.

### Tarefas
- [ ] Remover `server/replit_integrations/*` da arquitetura ativa
- [ ] Criar modelo de usuario local (se necessario, ajustar schema)
- [ ] Implementar hash de senha seguro
- [ ] Implementar login por email + senha
- [ ] Implementar sessao local (cookie session ou JWT)
- [ ] Criar seed do usuario master inicial
- [ ] Criar rota `/login` funcional na UI
- [ ] Ajustar `useAuth` / guards da area interna
- [ ] Substituir redirecionamentos de `/api/login` e `/api/logout`
- [ ] Implementar middleware `requireAuth`
- [ ] Implementar middleware `requireMaster`

### Criterio de conclusao
O app roda fora do Replit com login proprio, o usuario master acessa o painel, e rotas sensiveis exigem permissao correta.

---

## M2 - Modelo de agenda real por profissional

### Objetivo
Criar o nucleo real de disponibilidade que sustenta o booking.

### Tarefas
- [ ] Adicionar tabela `employee_availability`
- [ ] Adicionar tabela `employee_time_off`
- [ ] Criar schema e tipos compartilhados
- [ ] Criar CRUD de disponibilidade por profissional
- [ ] Permitir definir janelas por dia da semana
- [ ] Permitir bloqueios/folgas por data
- [ ] Implementar servico de calculo de slots disponiveis
- [ ] Considerar duracao do servico no calculo dos horarios
- [ ] Impedir slots que conflitam com agendamentos existentes

### Criterio de conclusao
Existe uma fonte unica de verdade para disponibilidade real, pronta para alimentar o booking publico e a agenda interna.

---

## M3 - Booking publico funcional com disponibilidade real

### Objetivo
Transformar o fluxo publico em agendamento real, sem mocks.

### Tarefas
- [ ] Remover array fixo de horarios do booking
- [ ] Consumir endpoint real de disponibilidade
- [ ] Corrigir a opcao `Sem preferencia` / `Qualquer disponivel`
- [ ] Buscar o melhor profissional disponivel quando aplicavel
- [ ] Implementar upsert de cliente por WhatsApp
- [ ] Normalizar WhatsApp antes de salvar
- [ ] Validar conflitos antes de criar agendamento
- [ ] Criar agendamento com snapshot de valor e comissao
- [ ] Exibir feedbacks de erro/sucesso confiaveis
- [ ] Garantir UX boa em celular

### Criterio de conclusao
O cliente consegue agendar pelo fluxo publico com horarios reais, sem duplicar cadastro indevidamente e sem conflito de agenda.

---

## M4 - Dashboard interno funcional

### Objetivo
Finalizar a parte operacional e administrativa do produto.

### Tarefas
- [ ] Implementar pagina real `/app/agenda`
- [ ] Listar agendamentos com nome da cliente e servico (nao IDs crus)
- [ ] Permitir filtrar por data/profissional/status
- [ ] Implementar acoes de concluir/cancelar/reagendar
- [ ] Implementar pagina real `/app/financeiro`
- [ ] Exibir total faturado, repasse a profissionais e valor do salao
- [ ] Criar pagina `/app/clientes/:id`
- [ ] Exibir historico da cliente a partir de atendimentos concluidos
- [ ] Melhorar overview com dados do dia corretamente
- [ ] Ajustar navegacao mobile da area interna

### Criterio de conclusao
O painel interno suporta operacao diaria do salao com agenda, clientes, historico e financeiro basico funcionais.

---

## M5 - Alertas e retencao

### Objetivo
Transformar o app em ferramenta de recorrencia e fidelizacao.

### Tarefas
- [ ] Calcular alertas por ultimo atendimento concluido
- [ ] Respeitar `recommendedReturnDays` dos servicos
- [ ] Exibir lista util de clientes no momento de retorno
- [ ] Gerar sugestoes de mensagem para WhatsApp
- [ ] Exibir aniversarios (se o campo for adicionado no futuro) ou manter a feature preparada sem quebrar o MVP
- [ ] Permitir copiar mensagem rapidamente
- [ ] Validar o modulo `/app/alertas` com dados reais

### Criterio de conclusao
O master consegue usar os alertas como apoio comercial real para recontato manual.

---

## M6 - PWA real e instalavel

### Objetivo
Entregar a experiencia de app instalavel em celular e desktop.

### Tarefas
- [ ] Criar `manifest.webmanifest`
- [ ] Configurar icones PWA
- [ ] Atualizar `index.html` com metadados mobile
- [ ] Implementar service worker
- [ ] Aplicar cache minimo do app shell
- [ ] Validar instalacao em Android/Chrome
- [ ] Validar instalacao em desktop
- [ ] Garantir favicon e branding consistentes

### Criterio de conclusao
O projeto pode ser instalado como app, com experiencia PWA coerente.

---

## M7 - Hardening e deploy no Coolify

### Objetivo
Preparar o app para deploy estavel na VPS.

### Tarefas
- [ ] Criar `.env.example`
- [ ] Revisar scripts de build/start
- [ ] Validar build de producao
- [ ] Validar `npm run db:push`
- [ ] Ajustar configuracao para Coolify (porta, start command, envs)
- [ ] Tratar erros de inicializacao com mensagens claras
- [ ] Revisar logs e falhas comuns
- [ ] Validar fluxo basico pos-deploy

### Criterio de conclusao
O app sobe no Coolify com banco configurado, buildando e servindo corretamente.

---

## Ordem recomendada de execucao

1. M0
2. M1
3. M2
4. M3
5. M4
6. M5
7. M6
8. M7

Nao inverter M1/M2/M3: auth e disponibilidade sao base estrutural.

---

## Testes minimos por milestone

### Para cada milestone concluido
- [ ] `npm run check`
- [ ] testar fluxo principal alterado
- [ ] revisar responsividade em mobile
- [ ] registrar resultado no `Progress Tracker`
- [ ] registrar decisoes tecnicas relevantes no `Decision Log`

