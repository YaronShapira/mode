# How we write code in this repo

This file is for everyone who writes code here: both of us, and any AI agent we use (Claude, Cursor, Copilot, Codex, Gemini or anything else).
Read it before you write or change code. When a rule here and your own habit disagree, this file wins.

## The project in two lines

Mode is an online clothing store: catalog, product variants (size and color) with their own stock, a saved cart, promotions and coupons, mock checkout, and an admin panel.
It is a university course project (Afeka 10266), so both of us must understand and be able to explain every line, without AI, in a live defense.

That last point drives most of the rules below. Code we cannot explain is worth zero points, however clever it is.

## Stack

| Part            | What we use                                                                                                                                                                  |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language        | TypeScript everywhere, strict mode, TypeScript 6.0                                                                                                                           |
| `client/`       | React + Vite                                                                                                                                                                 |
| `server/`       | Node.js 22 + Express 5. Node runs the `.ts` files directly, there is no build step                                                                                           |
| Database        | PostgreSQL, queried with plain SQL through `pg`                                                                                                                              |
| Lint and format | ESLint 10 (typescript-eslint strict and stylistic, SonarJS, the house rules below) and Prettier, set up inside `server/` and `client/`, one shared `.prettierrc` at the root |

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

```ts
// NO
if (!user) return response.status(401).end();

// YES
if (!user) {
  return response.status(401).end();
}
```

### Let the code breathe

Separate logical blocks with a blank line: the declarations, each loop, each `if`, and the final `return`. Lines that do one thing together stay together.

```ts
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

```ts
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

### ESLint enforces most of this file

`npm run lint` fails on these, so fix them before pushing. `npm run lint:fix` fixes the blank lines and most style rules by itself. A pre-commit hook also runs ESLint and Prettier on the staged files and stops the commit if an error is left, and a pre-push hook runs the typecheck and the unit tests. Fix the error; never skip a hook with `--no-verify`.

- Single-letter names, a missing brace on an `if`, `==` instead of `===`.
- A missing blank line before an `if`, a loop, a `return`, or after a block of declarations.
- A nested array callback (a `.map` or `.filter` inside another one's callback). Use a `for...of` loop.
- `await` inside a call or inside an `if (...)`, like `response.json(await x)`. Await into a named const first.
- A promise nobody awaits, an `async` callback where a normal one is expected, or `await` on something that is not a promise.
- An object inside a template string, which prints `[object Object]`.
- Using a value typed `any`, like a field of an untyped error. Give it a type first.
- `console.log`. Use `console.info`, `console.warn` or `console.error`, and pass an error as is: `console.error(message, error)`.
- Blocks nested more than 4 deep, `parseInt` without `10`, changing a function's parameter, and the SonarJS bug and security checks.
- In tests: `it.only`, a wrong `expect`, or an `expect` inside an `if` or a `catch`.

## 4. TypeScript

- Never use `any`. ESLint enforces this. If a type is unknown, use `unknown` and narrow it.
- Use `interface` for object shapes. Name a shape once and reuse it, never write the same inline type twice.
- Types used by more than one file of a feature go in `<feature>.types.ts` next to it.
- Use `import type` for imports that are only types.
- Import local files with their `.ts` extension: `import { app } from './app.ts'`. Node needs it to run TypeScript directly.
- Only syntax that Node can strip is allowed: no `enum`, no `namespace`, no constructor parameter properties. Use a union of strings instead of an enum: `type OrderStatus = 'paid' | 'shipped'`. `tsc` enforces this.
- Keep TypeScript simple: plain `interface`s, type annotations on parameters and return values, and string unions. No `satisfies`, no generics of our own, no conditional or mapped types, no function overloads. If a type needs explaining, it is too clever.
- An unused parameter keeps its normal name, with no `_` prefix: `async listCategories(request: Request, response: Response)` is fine even when `request` is unused. ESLint and `tsc` are set up to allow it.
- Type errors do not stop the server from running, so a pre-push hook runs `npm run typecheck` and the unit tests in both folders, and stops the push if either fails.
- An item read from an array can be missing: `rows[0]` is typed `Row | undefined`, so check it before using it. A query that must return a row throws a clear error when it does not.

## 5. Server structure

Code is grouped by feature. Each feature has its own folder under `server/src/modules/`, and every feature has the same four files.

```
server/src/
  index.ts                 starts the server, nothing else
  app.ts                   builds the Express app: middleware, routers, error handler
  http-error.ts            HttpError(status, message), thrown by services for expected errors
  id-schema.ts             zod schema for an id in the URL
  db/pool.ts               the single PostgreSQL pool, imported only by repositories
  middleware/
    error-handler.ts       the one central error handler
  modules/
    products/              every feature looks like this
      products.routes.ts
      products.controller.ts
      products.service.ts
      products.repository.ts
      products.schema.ts   zod schemas for this feature's requests
      products.types.ts    only when needed
```

The layers call in one direction only: routes -> controller -> service -> repository.

| Layer             | Does                                                                                      | Never does                                |
| ----------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------- |
| `*.routes.ts`     | Maps a URL to a controller function and attaches middleware (auth, role check)            | Logic, SQL, calling a repository          |
| `*.controller.ts` | Validates `request` with the feature's zod schema, calls one service function, sends JSON | SQL, business rules, calling a repository |
| `*.service.ts`    | Business rules: not found, permissions, stock rules, logging                              | SQL, touching `request` or `response`     |
| `*.repository.ts` | All SQL for the feature, including transactions. Returns rows, or `undefined` when none   | Business rules, throwing `HttpError`      |

ESLint enforces the arrows: only repositories may import `db/pool.ts` or `pg`, and controllers and routes may not import a repository.

Rules:

- Each file exports one object named after its feature and layer, holding all its functions: `productsController`, `productsService`, `productsRepository`. No loose exported functions and no TypeScript namespaces.
- Repository functions are named after what they do in the database: `findActiveProducts`, `findProductById`, `insertProductWithVariants`, `updateVariantStock`. Service functions use `get`, `create`, `update`: `getActiveProducts`, `createProduct`.
- A transaction lives in one repository function, so services never handle database connections.
- Controller functions type their parameters as `(request: Request, response: Response)`, imported from `express`.
- Never put `await` inside `response.json(...)`. Await the service into a named variable first, then send the variable.

```ts
export const productsController = {
  async getProduct(request: Request, response: Response) {
    const productId = idSchema.parse(request.params.id);
    const product = await productsService.getActiveProductById(productId);

    response.json(product);
  },
};

export const productsService = {
  async getActiveProductById(productId: number): Promise<ProductWithVariants> {
    const product = await productsRepository.findActiveProductById(productId);

    if (!product) {
      throw new HttpError(404, 'Product not found');
    }

    const variants = await productsRepository.findVariantsByProductId(productId);

    return { ...product, variants };
  },
};
```

- For an expected failure (not found, out of stock, no permission), the service throws `new HttpError(404, 'Product not found')`. The central error handler turns it into the response. Controllers do not need `try/catch`, Express 5 forwards errors from async handlers by itself.
- Every error response has the same shape: `{ "error": { "message": "..." } }`.
- A new feature is registered in `app.ts` with one line: `app.use('/api/orders', ordersRouter)`.

## 6. Comments

Default to no comments. Good names and small functions explain what the code does. The commit message and the PR explain why.

Write a comment only when, without it, the next person to edit that line will probably introduce a bug. That is rare.

- One line, never two.
- A normal sentence, in simple words, that someone without the context understands on the first read.
- Name the real thing and what goes wrong for it.

```ts
// GOOD: explains a danger that is invisible in the code
// The stock check and the decrement must stay one statement, or two buyers can both get the last unit.

// BAD: says what the code already says
// loop over the cart items
// return 401 if no user
```

## 7. React (client)

- Function components and hooks only.
- One component per file, file named like the component: `ProductCard.tsx`.
- Server data is loaded in one place per screen, with a loading state and an error state the user can see.
- All text in the project is English: UI text, seed data, database values, code, comments and docs. Never write Hebrew anywhere in the repo.
- Never compute prices or totals in the browser for anything that matters. The server is the only source of truth for money.

## 8. Express (server)

- Validate every request body, query and parameter on the server, even if the client already checked it.
- Validation uses a zod schema in `<feature>.schema.ts`. The controller calls `schema.parse(...)`, and the error handler turns a failure into a 400.
- Use correct status codes: 200, 201, 204, 400, 401, 403, 404, 409. Errors go through one central error handler and always have the same shape.
- Check the user's role on the server for every protected route. Hiding a button in the client is not security.
- Never send a password hash or a secret back in a response.

## 9. Database

- Always use parameterized queries (`$1`, `$2`). Never build SQL by joining strings with user input.
- Money is stored as `NUMERIC(10,2)` in the database and calculated in agorot (whole numbers) in our code, so totals never get floating point errors. Turn each price into agorot with `Math.round(price * 100)`, do every sum and discount on whole numbers, round again after a percentage (`Math.round(totalAgorot * 0.9)`), and divide by 100 only in the value you return. `getCartQuote` in `carts.service.ts` shows it.
- A write followed by a read of the same data belongs in one transaction.
- A transaction runs on one client taken from the pool, and every query in it uses that same client. Always release the client in `finally`.
- Never run `Promise.all` over a list that comes from data (rows, cart items, users) against the database. Use one bulk query (`WHERE id = ANY($1)`), or a plain `for...of` loop with `await`.
- Schema changes go through a new numbered file in `server/db/migrations/` (`002_...sql`), applied with `npm run db:migrate`. Never edit a migration that was already pushed.
- Tables, columns and JSON fields in the API use snake_case, the same names as the database, so rows are returned as they are with no renaming.

## 10. Logging

- One `console.info` when something important finishes (an order placed, a stock update, a cancellation), with the relevant ids.
- `console.error` for errors, with enough context to find the cause.
- Never log per item in a loop, and never log passwords, tokens or card data.

## 11. Tests

`server/` and `client/` are separate projects with their own `package.json`. There is no `package.json` at the repo root, so run every command inside the folder you work on.

Unit tests use Vitest (same API as Jest: `describe`, `it`, `expect`, `vi.fn()`, `vi.spyOn()`).

The client tests components with Vitest and React Testing Library in a fake browser (jsdom). Find elements the way a user does, by text or role (`screen.findByText`, `screen.getByRole`), and stub `fetch` with `vi.stubGlobal`. See `client/src/App.test.tsx`.

What gets unit tests, and what does not:

| Test                                                                      | Do not test                                                 |
| ------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Every `*.service.ts`: business rules, not found, what it returns and logs | Controllers: they only parse and pass along                 |
| Every file in `middleware/`: errors, auth, role checks                    | Repositories: plain SQL, covered later by integration tests |
| Every file in `utils/` with logic (the price calculation)                 | Routes, schemas, types                                      |

Rules:

- A new service function comes with its unit tests in the same push.
- Run `npm run test:coverage` in `server/` before pushing. It fails if any service, middleware or utils file is below 80% coverage, and it names the file. It catches an untested file, not every untested function, so writing the tests is still on you.
- The test file sits next to the file it tests: `products.service.ts` -> `products.service.test.ts`.
- Mock the repository with `vi.spyOn(productsRepository, 'findActiveProductById')`, so unit tests never touch a database. Call `vi.restoreAllMocks()` in `afterEach`.
- Cover every branch: the happy path and each error the service throws.
- Assert the arguments the service passes to the repository (`toHaveBeenCalledWith(1, 10, 3)`), and give test data different ids (`id: 1`, `user_id: 7`), or a mixed up argument still passes.
- For an error path, check that nothing was logged: `expect(console.info).not.toHaveBeenCalled()`.
- Group by function, and name each test with the scenario and the expected result: `throws 404 when the product does not exist`.
- Silence logs with `vi.spyOn(console, 'info').mockReturnValue(undefined)`, and assert the log line where the service is supposed to log.

```ts
describe('productsService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getActiveProductById', () => {
    it('throws 404 when the product does not exist', async () => {
      vi.spyOn(productsRepository, 'findActiveProductById').mockResolvedValue(undefined);

      await expect(productsService.getActiveProductById(99)).rejects.toMatchObject({ status: 404 });
    });
  });
});
```

Integration tests against a real PostgreSQL come later, for anything with a transaction or a race: the last unit bought twice at once, a rollback when one item is out of stock, an order cancelled twice.

## 12. Writing style for docs, commits and PRs

Plain, short, direct. No corporate phrasing, no filler words, no em dash character. Say the thing and stop.
