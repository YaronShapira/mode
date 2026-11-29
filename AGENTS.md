# How we write code in this repo

This file is for everyone who writes code here: both of us, and any AI agent we use (Claude, Cursor, Copilot, Codex, Gemini or anything else).
Read it before you write or change code. When a rule here and your own habit disagree, this file wins.

## The project in two lines

Mode is an online clothing store: catalog, product variants (size and color) with their own stock, a saved cart, promotions and coupons, mock checkout, and an admin panel.
It is a university course project (Afeka 10266), so both of us must understand and be able to explain every line, without AI, in a live defense.

That last point drives most of the rules below. Code we cannot explain is worth zero points, however clever it is.

## Stack

| Part            | What we use                                           |
| --------------- | ----------------------------------------------------- |
| `client/`       | React + Vite, plain JavaScript (no TypeScript)        |
| `server/`       | Node.js 22 + Express 5, ES modules                    |
| Database        | PostgreSQL, queried with plain SQL through `pg`       |
| Lint and format | ESLint and Prettier, configured once at the repo root |

Do not add a library when a few lines of our own code do the job. Every new dependency needs a reason we can say out loud.

## 1. Simple beats clever

This is the most important rule. Write the simplest code that is correct, then stop.

If the code is harder to describe than the idea it implements, it is overbuilt. Signs you are overbuilding:

- A helper function that has exactly one caller.
- A wrapper whose body is one line calling another function.
- An option, flag or config value nobody asked for.
- A general mechanism when the task has exactly one case.
- One configurable function replacing two plain ones. Two named functions are easier to read.
- The same shape written out twice. Give it a name once instead.

Before adding any guard, check, branch, field or parameter, name what actually breaks without it. If nothing real breaks, leave it out. Deleting code is a valid improvement.

## 2. Names

- Never use single letter names, not even in `map`, `filter` or `forEach`. ESLint enforces this.
- Say what the value holds: `cartItems`, `remainingStock`, `appliedPromotions`. Avoid vague names like `data`, `result`, `tmp`, `item` when a better one exists.
- Booleans start with `is` or `has`: `isActive`, `isStackable`, `hasStock`. Database columns too.
- Functions that return something start with `get`: `getCartTotal`, `getProductById`.
- When changing existing code, keep the names already there unless they are wrong.

## 3. Shape of the code

### Always use braces on `if`

ESLint enforces this.

```js
// NO
if (!user) return res.status(401).end();

// YES
if (!user) {
  return res.status(401).end();
}
```

### Let the code breathe

Separate logical blocks with a blank line: the declarations, each loop, each `if`, and the final `return`. Lines that do one thing together stay together.

```js
// NO
const cartItems = await getCartItems(userId);
let subtotal = 0;
for (const cartItem of cartItems) {
  subtotal += cartItem.unitPrice * cartItem.quantity;
}
if (subtotal === 0) {
  return null;
}
return subtotal;

// YES
const cartItems = await getCartItems(userId);

let subtotal = 0;

for (const cartItem of cartItems) {
  subtotal += cartItem.unitPrice * cartItem.quantity;
}

if (subtotal === 0) {
  return null;
}

return subtotal;
```

### No nested callbacks

A single flat `.map(product => product.id)` or `.filter(variant => variant.stock > 0)` is fine.
If a callback calls another helper or contains another callback, use a plain `for...of` loop instead.

```js
// NO
const units = cartItems.flatMap(cartItem => Array.from({ length: cartItem.quantity }, () => toUnit(cartItem)));

// YES
const units = [];

for (const cartItem of cartItems) {
  for (let count = 0; count < cartItem.quantity; count++) {
    units.push({ variantId: cartItem.variantId, price: cartItem.unitPrice });
  }
}
```

### Formatting is Prettier's job

Do not hand format code or argue about quotes and commas. Run `npm run format` and move on.

## 4. Comments

Default to no comments. Good names and small functions explain what the code does. The commit message and the PR explain why.

Write a comment only when, without it, the next person to edit that line will probably introduce a bug. That is rare.

- One line, never two.
- A normal sentence, in simple words, that someone without the context understands on the first read.
- Name the real thing and what goes wrong for it.

```js
// GOOD: explains a danger that is invisible in the code
// The stock check and the decrement must stay one statement, or two buyers can both get the last unit.

// BAD: says what the code already says
// loop over the cart items
// return 401 if no user
```

## 5. React (client)

- Function components and hooks only.
- One component per file, file named like the component: `ProductCard.jsx`.
- Server data is loaded in one place per screen, with a loading state and an error state the user can see.
- UI text is in Hebrew. Code, names and comments are in English.
- Never compute prices or totals in the browser for anything that matters. The server is the only source of truth for money.

## 6. Express (server)

- Validate every request body, query and parameter on the server, even if the client already checked it.
- Use correct status codes: 200, 201, 204, 400, 401, 403, 404, 409. Errors go through one central error handler and always have the same shape.
- Check the user's role on the server for every protected route. Hiding a button in the client is not security.
- Never send a password hash or a secret back in a response.

## 7. Database

- Always use parameterized queries (`$1`, `$2`). Never build SQL by joining strings with user input.
- Money is stored as `NUMERIC(10,2)` in the database and calculated in agorot (whole numbers) in JavaScript, so totals never get floating point errors.
- A write followed by a read of the same data belongs in one transaction.
- A transaction runs on one client taken from the pool, and every query in it uses that same client. Always release the client in `finally`.
- Never run `Promise.all` over a list that comes from data (rows, cart items, users) against the database. Use one bulk query (`WHERE id = ANY($1)`), or a plain `for...of` loop with `await`.
- Schema changes go through migration files, never by hand on one machine.

## 8. Logging

- One `console.info` when something important finishes (an order placed, a stock update, a cancellation), with the relevant ids.
- `console.error` for errors, with enough context to find the cause.
- Never log per item in a loop, and never log passwords, tokens or card data.

## 9. Tests

- Unit tests for pure logic, starting with the price calculation (promotions and coupons).
- Integration tests against a real PostgreSQL for anything with a transaction or a race: the last unit bought twice at once, a rollback when one item is out of stock, an order cancelled twice.
- A test name says the scenario and the expected result: `rejects the second buyer when only one unit is left`.

## 10. Writing style for docs, commits and PRs

Plain, short, direct. No corporate phrasing, no filler words, no em dash character. Say the thing and stop.
