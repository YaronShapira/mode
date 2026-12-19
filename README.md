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
npm run db:seed      # sample data in every table
```

`npm run db:seed` empties every table and loads fresh sample data: 5 users, 7 categories, 26 products with 56 variants (some sold out, one product hidden), promotions and coupons (active, expired and switched off), carts, 7 orders in every status, honeypot attempts and IP blocks, and AI stylist conversations.

Sample accounts, all with the password `Password123!`:

| Email             | Role     |
| ----------------- | -------- |
| `admin@mode.test` | admin    |
| `dana@mode.test`  | customer |
| `noam@mode.test`  | customer |
| `maya@mode.test`  | customer |
| `itay@mode.test`  | customer |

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

## Postman collection

`postman/mode-api.postman_collection.json` covers every route of the server with tests on the status code and the response body. `postman/mode-local.postman_environment.json` holds `baseUrl` and the customer ids.

1. Import both files into Postman.
2. Select the `Mode local` environment.
3. Start the server, then run the whole collection with the Collection Runner.

Run the folders in the order they appear: Health, Categories, Products, Cart, Orders, Admin: products, Admin: orders. The folders pass ids to each other, so one request taken out of order can fail on a missing variable. From a terminal:

```bash
npx newman run postman/mode-api.postman_collection.json -e postman/mode-local.postman_environment.json
```

The cart routes take the customer from the `x-user-id` header until the login flow with JWT is built. The environment sets it to `2` (Dana), and the seeded carts belong to users 2 and 3.

Two folders change the sample data: `Admin: products` creates one product per run and the delete only hides it, and `Admin: orders` moves one order to `processing`. Run `npm run db:seed` to start again from clean data.

## Code style

Read [AGENTS.md](AGENTS.md) before writing code. It is the single style guide for both of us and for any AI agent we use. `CLAUDE.md` only points Claude Code to it.

## Lint, format, typecheck and tests

`server/` and `client/` are separate projects, each with its own `package.json`. Run these inside the folder you work on:

```bash
npm run lint          # ESLint: bugs and code rules
npm run format        # Prettier: rewrites formatting
npm run format:check  # Prettier: only reports
npm run typecheck     # TypeScript: type errors
npm test              # unit tests
```

In `server/` only:

```bash
npm run test:coverage # unit tests, fails below 80% coverage per file
```

The Prettier style lives once in `.prettierrc` at the repo root, and both folders use it.

A Git hook runs on every commit. `npm install` in `server/` sets it up (from `.husky/`): before a commit, ESLint fixes and Prettier formats the files you staged, in `server/` and `client/`. If a lint error is left that ESLint cannot fix, the commit stops and shows it. Before a push, a second hook runs the typecheck and the unit tests in both folders, and stops the push if either fails.

## Team

- Yaron Shapira
- Mia Izhaki

## Use of AI

To be filled as the project goes: what we used AI for and how.
