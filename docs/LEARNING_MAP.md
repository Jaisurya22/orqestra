# Learning Map — 30-Day MERN Notes → Orqestra

> **Purpose:** Topic-wise index of everything in the 30-day MERN notes
> (`/Users/jaisurya/MERN/day1 … day30`), the honest study status, and where
> each topic will be used while building Orqestra.
>
> **Sources read:** `/Users/jaisurya/MERN/MEMORY.md`, `JS-RULES.md`,
> `AGENTS.md`, the 30-day roadmap skill, and every `dayN/dayN.md`.
> **Snapshot date:** 2026-12-28 (study status last recorded in `MEMORY.md`:
> 2026-12-08).
>
> **Important:** A topic existing in a `dayN.md` checklist does **not** mean
> it was learned. Only evidence-based levels from `MEMORY.md` count.

### Status legend

| Label | Meaning |
| --- | --- |
| **L2 (verified)** | Wrote working code from scratch and it was verified (see `MEMORY.md`) |
| **Taught — unverified** | Explained/shown, but no passing exercise yet |
| **Material only** | Notes/examples exist, nothing attempted |
| **Skeleton only** | Only the day checklist exists; not studied |
| **Not started** | Included in roadmap, no material yet |

### Current overall position

- **MERN phase:** Phase 1 — JavaScript, **Day 5** (Deeper JS).
- **Verified L2 concepts so far:** `.map()`, `.filter()`, `.find()`, `.some()`,
  functions-as-values (pass vs call), chaining (`filter().reduce()`).
- **Taught, not verified:** lexical scope, closures (prediction check
  unanswered), `this`, `call`/`apply`/`bind`.
- **Covered but unassessed:** `shift`/`unshift`, `findIndex`, `sort`,
  `forEach`, `every`, `reduce`, `push`/`pop`, `slice`/`splice`, `includes`;
  most of Day 1–2 material; all of Day 4 (studied on another laptop; exercise
  `paidOrderSummary` not attempted).
- **Not yet practised:** async JS (Day 7 — event loop, promises,
  `async`/`await`, `fetch`); DOM (Day 6).
- **Learner's self-report (2026-12-28, not in MERN notes yet):**
  - **React:** not built yet — wants to learn by building (React + TypeScript).
  - **Node/Express/MongoDB tutorials:** typed along with some parts, watched
    others → recognition-heavy, no verified L2 yet.
  - **TypeScript:** not learned yet.
- **Corrected plan:** these are covered by the Practice Bridge
  (`docs/DEVELOPMENT_PLAN.md` §2, ADR-011) before Orqestra code starts.
- **How to study each topic:** see `AGENTS.md` §4–7 (why first, one concept
  at a time, tiny example, one check/exercise, evidence-based levels).

---

## Phase 1 — JavaScript fundamentals (Days 1–7)

### Day 1 — JavaScript Basics

**Topics:** what JavaScript is; engine vs runtime; variables `let`/`const`/`var`;
primitive types and `typeof`; operators (arithmetic, assignment, comparison,
logical, `??`); type conversion vs coercion; truthy/falsy values; `if/else`,
ternary, `switch`.

**Notes status:** full notes + practice file (`day1/day1.md`, `day1/day1.js`)
with examples, 3 diagnostic checks and exercises (FizzBuzz, grade, describe,
Two Sum, `withDefault`, `isAdult`). **No exercises assessed yet (unassessed).**

**Used in Orqestra:** variables and operators everywhere; truthy/falsy and
`??` in validation and defaults (`port ?? 4000`); conditionals in business
rules (e.g. approval required only for `production`); `===` to avoid coercion
bugs when comparing IDs/statuses.

### Day 2 — Functions

**Topics:** function declarations; function expressions (named/anonymous);
parameters vs arguments; `return` vs `console.log`; arrow functions (block vs
implicit return); IIFE (basics); generator functions (later); async functions
(later); scope (global/function/block); hoisting basics; default parameters;
callbacks.

**Notes status:** full notes + practice file (`day2/day2.md`,
`day2/day2.js`). **Unassessed.** Known gaps from `MEMORY.md`: hoisting timing
(`var` gives `undefined`, `let`/`const` throws `ReferenceError` — learner had
them swapped); arrow implicit return was unfamiliar.

**Used in Orqestra:** controllers, services, middleware, Mongoose hooks and
React components are all functions; callbacks → Express middleware and array
methods; default parameters for optional inputs; closures/scope → React hooks
and module privacy.

### Day 3 — Arrays and Callbacks

**Topics:** array creation/indexing/length; `push`/`pop`; `shift`/`unshift`;
`slice`/`splice`; `indexOf`/`includes`; callback execution; `forEach`;
`map`; `filter`; `find`/`findIndex`; `some`/`every`; `reduce`; method chaining;
mutating vs non-mutating; `sort`.

**Notes status: partially verified.**

| Topic | Status |
| --- | --- |
| Callback functions / functions-as-values | L2 (pass vs call; 3-call and 4-call exercises earlier) |
| `.map()` | **L2 verified** — tax calculation `[110, 275, 44]`; original unchanged |
| `.filter()` | **L2 verified** — `[100, 40]`; original unchanged |
| `.find()` | **L2 verified** — returned `100`; original unchanged |
| `.some()` | **L2 verified** — `score.some((n) => n >= 80)` → `true` |
| Method chaining (`filter().reduce()`) | **L2 verified** — `orders` total `320` |
| `shift`/`unshift` | Covered by learner, unassessed (noted bug: `arr.shift(5)`) |
| `findIndex` | Covered, unassessed |
| `push`/`pop`, `slice`/`splice`, `includes`, `forEach`, `every`, `reduce` (alone), `sort`, mutating vs non-mutating rules | Material only / unverified |

**Used in Orqestra:** every list endpoint transforms data with `map`/`filter`/
`reduce`; React renders lists with `map`; role/permission checks use `some`/
`every`/`includes`; mutating vs non-mutating matters for React state updates
(never mutate state arrays directly).

### Day 4 — Objects

**Topics:** object creation; properties and methods; dot vs bracket notation;
adding/updating/deleting properties; nested objects; arrays of objects;
destructuring; spread; rest; `Object.keys()`/`values()`/`entries()`; optional
chaining (`?.`); shallow copy vs deep copy (`structuredClone`).

**Notes status:** studied on another laptop; reference examples added in
`day4/day4.js`; verification exercise `paidOrderSummary` **not attempted**.
**All unassessed.**

**Used in Orqestra:** JSON request bodies and API responses are objects;
Mongoose documents are objects; destructuring request fields and React props;
spread to update state/objects immutably; optional chaining for safe nested
data; arrays of objects are everywhere (releases, deployments, members).

### Day 5 — Deeper JavaScript

**Topics listed in `day5.md`:**

1. Template literals
2. String methods
3. Number methods
4. `Math` object
5. `Date` object
6. `Set` and `Map`
7. Error handling: `try`, `catch`, `finally`, `throw`
8. Strict equality vs loose equality (`===` vs `==`)
9. Lexical scope
10. Closures
11. `this` keyword
12. `call()`, `apply()`, `bind()`

**Notes status:** `day5.md` lists all 12 topics as material; on disk
`day5/day5.js` currently contains **4 worked sections** (lexical scope,
closures, `this`, `call`/`apply`/`bind`), each predict-then-run. `MEMORY.md`
says closures were taught in chat and the prediction check was **not
answered**. `JS-RULES.md` marks all four ⚠️ taught/unverified. The other 8
topics exist only as rows/notes — no verified practice.

> ⚠️ Discrepancy to confirm with the mentor: `day5.md`/`MEMORY.md` mention 12
> sections written in `day5.js`, but the file has 4 sections. Treat the other
> 8 as not practised until confirmed.

**Used in Orqestra:** template literals in logs/messages; `try/catch` and
`throw` for error handling and async code; `===` everywhere; `Date` for
timestamps and metrics ranges; `Map`/`Set` for lookups and deduplication;
closures in React hooks and module-level helpers; `this` rarely in our code
(avoid relying on it), but needed to read Express/Mongoose internals.

### Day 6 — DOM and Browser JavaScript

**Topics:** what the DOM is; DOM tree; `querySelector()`/
`querySelectorAll()`; creating/removing elements; `textContent` vs
`innerHTML`; attributes vs properties; `classList`; event listeners; event
object; bubbling and capturing; event delegation; forms and input handling;
basic form validation; `localStorage`/`sessionStorage`; `JSON.stringify()`/
`JSON.parse()`.

**Notes status:** **Skeleton only.** (`day6/day6.js` has a one-line experiment
and `day6/day6.html` exists, but no notes/assessment — not counted.)

**Used in Orqestra:** React handles DOM updates, but understanding the DOM
explains what React renders and why events work; event bubbling explains
React event behavior; forms/validation map directly to React controlled
forms; `localStorage`/JSON only if needed for client-side preferences (token
storage decision still open).

### Day 7 — Asynchronous JavaScript and Revision

**Topics:** synchronous vs asynchronous execution; call stack; event loop;
callback queue and microtask queue; `setTimeout()`/`setInterval()`; promises;
promise states; `.then()`/`.catch()`/`.finally()`; promise chaining;
`async`/`await`; `fetch()`; HTTP response handling; API integration; basic
debugging with browser DevTools; JavaScript mini-project.

**Notes status:** **Skeleton only.** (`day7/day7.js` has a small constructor
experiment, not async notes — not counted.)

**Used in Orqestra:** every Express handler and Mongoose query is async;
React data fetching uses `async/await` + `fetch`; error handling around failed
API/DB calls; event loop explains why non-blocking I/O matters in Node.js.
**This is a hard prerequisite before serious backend work.**

---

## Phase 2 — React (Days 8–13)

*All skeleton only — not started.*

### Day 8 — React Foundations
What React is and why; SPA vs traditional websites; Vite setup; project
structure; JSX; components; component composition; rendering elements.

### Day 9 — Props and Components
Props; passing props; destructuring props; reusable components; parent–child
relationships; `children` prop; conditional rendering; lists and keys.

### Day 10 — State and Events
What state is; `useState`; state updates; functional state updates; handling
events; controlled components; forms; lifting state up.

### Day 11 — Hooks
Rules of hooks; `useEffect`; effect dependencies; cleanup functions;
component lifecycle concepts; `useRef`; `useMemo`; `useCallback`; custom hooks.

### Day 12 — React Application Concepts
React Router; routes and nested routes; navigation; URL parameters; Context
API; state management concepts; error boundaries; loading and error states.

### Day 13 — React API Integration
Fetching data from APIs; Axios basics; GET/POST/PUT/PATCH/DELETE; handling
asynchronous data; API errors; environment variables; component organization;
React mini-project.

**Used in Orqestra:** the entire `client/` app — auth screens, organization
switcher, release board, approval dialogs, deployment history, incident
timeline, notifications, metrics dashboard; `useEffect` + fetch for API calls;
Context for auth; Router for feature pages; forms + loading/error/empty states
for every feature.

---

## Phase 3 — Node.js and Express (Days 14–19)

*All skeleton only — not started.*

### Day 14 — Node.js
What Node.js is; browser JS vs Node.js; the Node runtime; npm and
`package.json`; installing packages; CommonJS vs ES modules; `import`/`export`;
built-in modules; `fs`; `path`; environment variables.

### Day 15 — Backend Fundamentals
Client–server architecture; HTTP and HTTPS; request and response; HTTP
methods; status codes; headers; request body; JSON; building a basic Node HTTP
server.

### Day 16 — Express.js
What Express is; setup; routing; route parameters; query parameters; request
body; middleware; built-in middleware; custom middleware; error-handling
middleware; CORS.

### Day 17 — REST APIs
REST principles; CRUD; controllers; routes vs controllers; service layer
basics; request validation; API response structure; Postman/API testing;
pagination; filtering and sorting.

### Day 18 — Authentication and Security
Authentication vs authorization; password hashing; bcrypt; JWT; access
tokens; authentication middleware; protected routes; role-based authorization
basics; cookie basics; CORS security; input validation; common API security
risks.

### Day 19 — Backend Project
Building a REST API; organizing project folders; separating routes and
controllers; error handling; environment configuration; testing all
endpoints; debugging backend issues.

**Used in Orqestra:** the entire `server/` app — Node runtime, TypeScript
build, Express routing/middleware, REST controllers/services, validation,
error middleware, JWT auth + role checks for organizations/releases/etc.,
environment configuration.

---

## Phase 4 — MongoDB (Days 20–23)

*All skeleton only — not started.*

### Day 20 — MongoDB Fundamentals
What a database is; SQL vs NoSQL; MongoDB architecture; database, collection,
document; BSON; MongoDB Atlas; MongoDB Compass; basic queries.

### Day 21 — MongoDB Operations
Insert, find, update, delete; query operators; comparison operators; logical
operators; projection; sorting; pagination.

### Day 22 — Mongoose
What Mongoose is; database connection; schemas; models; schema validation;
default values; timestamps; CRUD with Mongoose; relationships and references.

### Day 23 — Advanced Database Concepts
`populate`; one-to-one relationships; one-to-many relationships; aggregation
pipeline basics; indexes; unique constraints; data modeling; error handling;
connection management.

**Used in Orqestra:** `docs/DATABASE.md` becomes Mongoose models — `User`,
`Organization`, `Membership`, `Service`, `Environment`, `Release`, `Approval`,
`Deployment`, `Incident`, `AuditLog`, `Notification`; unique indexes (email,
slug, version); org-scoped queries; populate for relations; aggregation for
the metrics dashboard.

---

## Phase 5 — Full-Stack MERN (Days 24–27)

*All skeleton only — not started.*

### Day 24 — Connect Frontend and Backend
React frontend setup; Express backend setup; connecting frontend to backend;
API requests; CORS configuration; environment variables.

### Day 25 — Authentication
Registration; login; password hashing; JWT generation; token verification;
protected frontend routes; logout.

### Day 26 — CRUD Integration
Create records; read records; update records; delete records; form
validation; loading states; error messages.

### Day 27 — Complete Application
Task management application; user-specific tasks; authentication; full CRUD;
responsive UI; testing frontend and backend together.

**Used in Orqestra:** the vertical slices M4–M9 — login across React+Express,
release CRUD, approvals, deployments, incidents with loading/error/empty
states; the Day 27 task-manager pattern is re-applied as user/org-scoped
Orqestra resources.

---

## Phase 6 — Deployment and Revision (Days 28–30)

*All skeleton only — not started.*

### Day 28 — Deployment
Git fundamentals; GitHub repository; production build; deploying React
frontend; deploying Node backend; production environment variables; connecting
the production database.

### Day 29 — Testing and Debugging
Browser DevTools; backend logs; API testing; debugging; basic unit testing
concepts; integration testing concepts; fixing project issues.

### Day 30 — Final Revision
Explain the complete MERN architecture; frontend-to-backend communication;
authentication flow; database operations; review JavaScript fundamentals,
React hooks, REST APIs; finalize GitHub README; prepare the project
explanation for interviews.

**Used in Orqestra:** M13 and ongoing — Git workflow from the start, Docker/
CI/CD later, Vitest/Supertest/Playwright tests, production deployment, and the
ability to explain the whole Orqestra system from memory.

---

## Topic → Orqestra usage quick map

| Learning topic | Where it shows up in Orqestra |
| --- | --- |
| Variables, types, operators, truthiness | Validation, defaults (`??`), permission conditions |
| Functions, callbacks, closures | Express handlers, middleware chain, services, React hooks |
| Arrays (`map`/`filter`/`reduce`/`find`/`some`/`every`) | API list transformations, React lists, app code |
| Objects, destructuring, spread, optional chaining | JSON bodies, Mongoose docs, React props/state |
| Error handling (`try/catch`, throwing) | Async handlers, services, error middleware |
| Promises / async-await / fetch | Mongoose queries, API client, async route handlers |
| DOM & events | Foundation for understanding React rendering/events |
| React | All of `client/` |
| Node.js / HTTP / Express | All of `server/` |
| REST API design | `docs/API.md` → `/api/v1` routes |
| Auth (hashing, JWT, RBAC) | Users, organizations, permissions, approvals |
| MongoDB / Mongoose | All collections in `docs/DATABASE.md` |
| Testing (Vitest/Supertest/Playwright) | Unit tests, API tests, end-to-end flows |
| Git / deployment / Docker / CI | Version control, M13 deployment, GitHub Actions |

---

## Honest summary (what is really verified)

**Verified with code evidence (L2):**
- Functions as values (passing vs calling a callback)
- `.map()` on arrays
- `.filter()` on arrays
- `.find()` on arrays
- `.some()` on arrays
- Chaining `filter().reduce()` on an array of orders

**Everything else in Days 1–5 is unassessed, material-only, or taught but
unverified.** Days 6–30 are skeleton-only. Do not treat familiarity as
mastery — re-verify shaky topics with small exercises while building
(`AGENTS.md` §6).

## Notes / discrepancies found during extraction

1. `day5.md` and `MEMORY.md` say 12 concepts are written in `day5/day5.js`,
   but the current file on disk contains 4 sections (lexical scope, closures,
   `this`, `call`/`apply`/`bind`). Confirm whether the other 8 exist elsewhere
   before assuming they were covered.
2. `day6/day6.js`, `day6/day6.html` and `day7/day7.js` contain small
   experiments (element creation, an `Employee` constructor) without notes or
   assessment — not counted as progress.
3. `MEMORY.md` was last updated 2026-12-08; if study continued after that
   date, re-sync this map from the MERN repo before planning project tasks.
