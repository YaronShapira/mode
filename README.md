# Mode

Online clothing store with per-variant inventory, promotions and coupons, a saved cart, mock checkout and an admin panel.
Afeka course 10266 (Web platforms), final project, topic 20.

## Stack

- `client/`: React + Vite
- `server/`: Node.js + Express
- Database: PostgreSQL

## Requirements

- Node.js 22 or newer
- PostgreSQL 15 or newer (needed once the database work starts)

## Running locally

Server, in one terminal:

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The server listens on http://localhost:3000. Check it with http://localhost:3000/api/health.

Client, in a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. Vite forwards every `/api` request to the server, so the page should say the server answers.

## Team

- Yaron Shapira
- Partner: add your name here

## Use of AI

To be filled as the project goes: what we used AI for and how.
