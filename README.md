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

Database, once (needs Docker). `docker-compose.yml` starts PostgreSQL with the same settings as `server/.env.example`:

```bash
docker compose up -d
cd server
cp .env.example .env
npm install
npm run db:migrate   # creates the tables
npm run db:seed      # sample categories, products, promotions and coupons
```

`npm run db:seed` empties the catalog tables (and the orders that point at them) before loading the sample data.

Server, in one terminal:

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The server listens on http://localhost:3000. Check it with http://localhost:3000/api/health. It answers `"database": "down"` when PostgreSQL is not running.

Client, in a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. Vite forwards every `/api` request to the server, so the page should say the server answers.

## Code style

Read [AGENTS.md](AGENTS.md) before writing code. It is the single style guide for both of us and for any AI agent we use. `CLAUDE.md` only points Claude Code to it.

## Lint, format, typecheck and tests

`server/` and `client/` are separate projects, each with its own `package.json`. Run these inside the folder you work on:

```bash
npm run lint          # ESLint: bugs and code rules
npm run format        # Prettier: rewrites formatting
npm run format:check  # Prettier: only reports
npm run typecheck     # TypeScript: type errors
```

In `server/` only:

```bash
npm test              # unit tests
npm run test:coverage # unit tests, fails below 80% coverage per file
```

The Prettier style lives once in `.prettierrc` at the repo root, and both folders use it.

## Team

- Yaron Shapira
- Mia Izhaki

## Use of AI

To be filled as the project goes: what we used AI for and how.
