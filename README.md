# Mode

Online clothing store with per-variant inventory, promotions and coupons, a saved cart, mock checkout and an admin panel.
Afeka course 10266 (Web platforms), final project, topic 20.

## Stack

- TypeScript everywhere
- `client/`: React + Vite
- `server/`: Node.js + Express. Node runs the TypeScript files directly, there is no build step
- Database: PostgreSQL

## Requirements

- Node.js 22.18 or newer (runs TypeScript files directly)
- PostgreSQL 15 or newer (needed once the database work starts)

## Running locally

Server, in one terminal:

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The server listens on http://localhost:3000. Check it with http://localhost:3000/api/health. It answers `"database": "down"` until PostgreSQL is running and `DATABASE_URL` in `.env` points to it.

Client, in a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. Vite forwards every `/api` request to the server, so the page should say the server answers.

## Code style

Read [AGENTS.md](AGENTS.md) before writing code. It is the single style guide for both of us and for any AI agent we use. `CLAUDE.md` only points Claude Code to it.

## Lint, format and typecheck

These run from the repo root and cover both `client/` and `server/`:

```bash
npm install
npm run lint          # ESLint: bugs and code rules
npm run format        # Prettier: rewrites formatting
npm run format:check  # Prettier: only reports
npm run typecheck     # TypeScript: type errors in client and server
```

## Team

- Yaron Shapira
- Mia Izhaki

## Use of AI

To be filled as the project goes: what we used AI for and how.
