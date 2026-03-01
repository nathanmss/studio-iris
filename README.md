# Studio Iris Damasceno

Aplicacao full-stack para landing page + operacao interna de agendamentos do Studio Iris Damasceno.

## Stack

- React + TypeScript + Vite
- Wouter + TanStack Query + Tailwind
- Express + Drizzle ORM + PostgreSQL

## Bootstrap local

1. Instale dependencias:

```bash
npm install
```

2. Crie o ambiente local:

```bash
cp .env.example .env
```

3. Ajuste o `DATABASE_URL` e o `SESSION_SECRET` no `.env`.

4. Rode as validacoes:

```bash
npm run check
```

5. Suba em desenvolvimento:

```bash
npm run dev
```

## Scripts

- `npm run dev`: executa API + frontend em modo desenvolvimento
- `npm run check`: validacao de tipos TypeScript
- `npm run build`: build de cliente e servidor
- `npm run start`: sobe build de producao
- `npm run db:push`: aplica schema no banco via Drizzle

## Status atual

Projeto em migracao para remover acoplamentos do Replit. O fluxo de autenticacao legado sera substituido por auth local no M1.
