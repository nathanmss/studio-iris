# Studio Iris Damasceno - codex-exec-plan.md

## Primeira sessao recomendada no Codex CLI

### Objetivo
Executar o M0 sem dispersao.

### Prompt sugerido para o Codex CLI

Leia `specs.md`, `milestones.md` e `AGENTS.md` antes de qualquer alteracao.
Execute apenas o M0.
Remova arquivos especificos do Replit que nao devem permanecer no projeto, prepare um `.env.example`, valide `npm install`, rode `npm run check` e atualize o `Progress Tracker` em `specs.md` ao final.
Nao avance para o proximo milestone.
Sempre consulte o Context7 MCP antes de qualquer mudanca relevante em toolchain, Vite, React, Tailwind, Express ou Drizzle.

### Checklist da primeira sessao

- [ ] limpar `.git` herdado
- [ ] remover `.replit`
- [ ] remover `.local`
- [ ] remover `attached_assets`
- [ ] revisar dependencias Replit no `package.json`
- [ ] criar `.env.example`
- [ ] validar instalacao e tipagem
- [ ] registrar progresso em `specs.md`

## Segunda sessao recomendada

### Objetivo
Iniciar o M1 (apenas com aprovacao do usuario).

### Foco
- remover auth do Replit
- desenhar auth local
- criar seed do master
- preparar rota `/login`