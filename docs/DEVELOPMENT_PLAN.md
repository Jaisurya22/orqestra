# Development Plan — Orqestra

> **Status:** Planning document. Only Milestone 0 (documentation setup) is
> done. No application code exists yet.
>
> **⚠️ Current phase: Practice Bridge (Stages 1–3) — Orqestra Task 1 is on
> hold until the bridge is complete (see §2).** Each task starts only after the
> learner approves it and `docs/PROGRESS.md` names it as the current task.

- **Last updated:** 2026-12-28 (bridge plan adopted)
- **Related:** `docs/PROGRESS.md`, `docs/LEARNING_MAP.md`, `AGENTS.md`,
  `docs/ARCHITECTURE.md`

---

## 1. How this plan works

- We build **one small task at a time**. A task should be understandable,
  testable and finishable in one or two short sessions.
- Every task follows the mentor loop: **why → one concept → tiny example →
  learner attempts → review → evidence → docs update**.
- We do **not** start a task until prerequisites are learned. If a prerequisite
  is from the 30-day MERN roadmap and not covered yet, we teach it
  just-in-time (one concept at a time) before using it.
- Every task has acceptance criteria and a manual/automated test. "Done" means
  verified by the learner, not just written.
- **Every implementation step ends with a visible demo** (`AGENTS.md` §9):
  - **Backend:** exact request (method + URL), command to run, expected status
    code and JSON, relevant server log, DB before/after when data changes, and
    one failure case (e.g. 400/401/403/404/409).
  - **UI:** route/page, exact click/typing action, visible before → after
    (text, row, badge, loading/error/empty state), and what the Network tab
    shows.
  - If one side does not exist yet (e.g. backend-only before M4), say so
    explicitly and demo the side that exists.
  - Never say "it works" without a reproducible way to see it.
- We do not build features that are not in the current task. Planned is not
  implemented.

### Status legend

| Symbol | Meaning |
| --- | --- |
| ✅ | Done and verified |
| 🔄 | In progress |
| ⏳ | Not started |
| 🚧 | Blocked / waiting for a prerequisite |

---

## 2. Current phase — Practice bridge before Orqestra (Stages 1–3)

> **Do not start Orqestra Task 1 yet.**
>
> Adopted 2026-12-28 after the learner's real position was corrected:
> **React** has not been built yet (wants to learn by building),
> **Node/Express/MongoDB** tutorials were partly typed along and partly watched
> (recognition-heavy, not yet skill), **TypeScript** is new, and **JS async**
> is not yet practised. The bridge turns recognition into working, debuggable
> skill in plain JavaScript first — one unfamiliar thing at a time — before
> TypeScript and the Orqestra repo.
>
> **Bridge format (updated 2026-12-28 — "main work in VS Code; drills
> elsewhere if required"):** the entire bridge is **building the releases app
> itself** in VS Code, incrementally (each step adds one working visible
> piece). Concepts (async, closures, `this`, hoisting, React hooks) are
> explained **just-in-time** when the app step needs them, then used in the
> app code immediately. No standalone practice files in the app workspace; if
> a tiny drill is genuinely required it is optional and run in an online
> compiler/other editor, not VS Code.
>
> **Where bridge code lives:** outside the Orqestra repo until Stage 4 —
> `/Users/jaisurya/orqestra-bridge/`, with `client/` (React JS) and later
> `server/` (Express JS) mirroring Orqestra's shape. The Orqestra repo stays
> documentation-only until Stage 4 starts.

### Stage 1 — Shore up JavaScript async + React JS (3–5 days) 🔄 CURRENT

**Goal:** the prerequisites both React and Express depend on.

**Project-driven sequence (build the releases app):**

1. **Scaffold the React JS app** (`client/`, Vite) and view the running page.
2. **Releases list from hardcoded data** — components, props, `map` + `key`.
3. **Interactive UI** — `useState`, events, a controlled form to add a release
   to the list.
4. **Load data asynchronously** — `fetch` a local `releases.json` in
   `useEffect`; learn promises/`async`/`await`/`try/catch` just-in-time here;
   show loading / error / empty states.
5. **One extra page** with React Router (e.g. release details or an About
   page).
6. **Shaky JS topics just-in-time** (closures, `this`, hoisting timing) —
   explain only when they appear in or block the app code; no separate drills.

**Done when:** the releases app lists, adds and loads releases from scratch and
you can explain each hook/render and the async flow.

### Stage 2 — Backend mini-build in plain JavaScript (4–6 days) ⏳

**Goal:** turn "watched tutorial" into working, debuggable knowledge — in JS
first (releases domain).

1. **Node + Express:** small server with 3–4 routes, middleware, JSON body
   handling, 404 + error middleware; test with `curl`/Postman.
2. **MongoDB:** Atlas + Compass/`mongosh`; insert/find/update/delete; then
   Mongoose schema, validation, unique index, timestamps.
3. **Mini CRUD API:** `GET/POST/PATCH/DELETE /releases` backed by MongoDB,
   tested with `curl`/Postman, including one duplicate → `409` and one
   invalid → `400` case.

**Done when:** build that CRUD API without following a tutorial and explain
request → route → controller → model → DB → response.

### Stage 3 — TypeScript bridge (2–3 short sessions) ⏳

**Goal:** enough TypeScript to read and write the Orqestra codebase.

- Learn only: basic types, interfaces/type aliases for objects, typing
  function parameters/returns, `strict`, `tsconfig`, reading TS errors.
- Exercise: convert 2–3 of your Stage 2 JS files to TypeScript.
- Skip advanced generics and utility types.

**Done when:** type an Express handler and a data object without help.

### Stage 4 — Orqestra (only after Stages 1–3) ⏳

1. Git init + first commit (docs already ready).
2. **Task 1:** server skeleton in Node + TypeScript + Express →
   `GET /api/v1/health` + visible `curl` demo.
3. **Task 2:** first Vitest + Supertest test.
4. **M2:** Mongoose connection.
5. **M3:** auth + organizations (JWT, hashing, middleware).
6. **M4:** React + TypeScript client (convert your React-JS habits; TypeScript
   on the frontend).
7. **First vertical slice:** create release in UI → POST → MongoDB → list
   releases in UI, shown with the visible backend + UI demo rule.

### What not to do now

- Don't start Orqestra with React TS + Express + MongoDB all at once.
- Don't re-watch tutorials end-to-end — use them only as reference while
  building.
- Don't count "watched" as learned; every stage ends with code you wrote and
  explained.

### Immediate next step (today)

The 3 diagnostic questions were answered 2026-12-28 (captured in
`docs/PROGRESS.md` / `docs/LEARNING_NOTES.md`). Learner chose to build the real
releases app directly. Next action: create `/Users/jaisurya/orqestra-bridge/`
and scaffold the React JS client in `client/` with Vite, run the dev server,
and report the local URL + what appears on the page. One next action at a
time.

---

## 3. Learning prerequisites mapped to milestones

The 30-day MERN notes live at `/Users/jaisurya/MERN`. Topic details are in
`docs/LEARNING_MAP.md`.

| Orqestra work | Needs these MERN topics first (or learn just-in-time) |
| --- | --- |
| Task 1 (server skeleton) | Bridge Stages 1–3: JS async + closures/`this`/hoisting, Node + Express (plain JS), TypeScript basics |
| M2 (MongoDB connection) | Bridge Stage 2 (MongoDB + Mongoose basics in plain JS) |
| M3 (auth & orgs) | REST controllers/services (Day 17), auth/security (Day 18), Mongoose models (Day 22–23) |
| M4 (React client) | Bridge Stage 1 React JS practice build, then React + TS (Days 8–13), plus CORS/env (Day 24) |
| M5–M9 (features) | Arrays/objects methods (Days 3–4), validation, Mongoose relations/aggregation (Day 23), full-stack CRUD (Days 24–27) |
| M11 (jobs/real-time) | Node async/event loop (Day 7/14), Redis/BullMQ and Socket.IO (project-specific lessons) |
| M13 (Docker/CI/deploy) | Git/deploy (Day 28), testing/debugging (Day 29), Docker/CI (project-specific lessons) |

**Current learner position (corrected 2026-12-28):**

- **JavaScript:** basics covered; `.map/.filter/.find/.some` + chaining
  verified (L2); closures/`this`/hoisting still shaky; **async (promises,
  async/await, fetch) not yet practised** — blocks React API calls and Node.
- **React:** not yet built; wants to learn by building (Stage 1 React JS
  practice build).
- **Node/Express/MongoDB:** partly typed along with tutorials, partly watched
  → recognition-heavy, not yet skill (Stage 2 plain-JS build).
- **TypeScript:** new (Stage 3 after plain JS).

**Gate before Task 1:** complete Bridge Stages 1–3 (or the equivalent
demonstrated skill) — see §2.

---

## 4. Milestones

| # | Milestone | Outcome | Learning focus | Status |
| --- | --- | --- | --- | --- |
| M0 | Documentation foundation | Docs, rules, context and plan in place | Repo structure, docs-as-contract | ✅ Done (plan revised to bridge-first, 2026-12-28) |
| — | **Practice bridge Stages 1–3** (§2) | JS async + React JS build → plain-JS Express/Mongo CRUD → TS conversion | JS async, closures/this/hoisting, React, Node/Express, MongoDB, Mongoose, TypeScript | 🔄 **Current phase** |
| M1 | Repo bootstrap + server skeleton | Git repo, `server/` TS + Express app, `/api/v1/health`, first test | Node, npm, TS basics, HTTP, Express, env vars, Supertest/Vitest | 🚧 Blocked — bridge first |
| M2 | Database foundation | MongoDB Atlas cluster, Mongoose connection, clear startup errors | MongoDB, collections/documents, connection handling | 🚧 Blocked — after M1 |
| M3 | Auth + organizations backend | Register/login/me, password hashing, JWT, create/list orgs, membership, auth/org middleware | Hashing, JWT, middleware, validation, error handling, models | 🚧 Blocked — after M1/M2 |
| M4 | React client foundation + auth screens | Vite React TS app, routing, login/register, protected dashboard shell, API client | React, JSX, props, state, effects, forms, router, fetch, CORS, env | 🚧 Blocked — bridge + M3 first |
| M5 | Members & permissions | Manage members/roles API + UI; permission checks enforced | RBAC, service rules, authorization tests | ⏳ |
| M6 | Services & environments | CRUD APIs + UI pages for services and environments | REST CRUD, validation, org scoping, indexes | ⏳ |
| M7 | Releases & approvals | Release lifecycle + QA/production approval workflow (API + UI) | State transitions, business rules, relations, notifications triggers | ⏳ |
| M8 | Deployments | Deployment records, status transitions, history (API + UI) | State machines, guards (approval required), timelines | ⏳ |
| M9 | Incidents | Incident lifecycle, timeline updates, links to deployments (API + UI) | Embedded docs vs refs, filtering, UI detail pages | ⏳ |
| M10 | Audit logs, notifications, metrics | Audit trail for key actions, in-app notifications, metrics dashboard | Cross-cutting concerns, aggregation, pagination | ⏳ |
| M11 | Background jobs + real-time | Redis + BullMQ worker for async notifications/delayed jobs; Socket.IO live updates | Queues, workers, retries, rooms, auth for sockets | ⏳ |
| M12 | GitHub Actions + Slack integrations | Webhook-driven deployment updates; Slack notifications | Webhooks, signatures, external APIs | ⏳ |
| M13 | Hardening, containers, CI/CD, deployment | Playwright E2E for critical flows, Docker Compose, GitHub Actions CI, production deploy docs | Testing, Docker, CI/CD, deployment, debugging | ⏳ |

---

## 5. When each technology is introduced

| Technology | First introduced | Why not earlier |
| --- | --- | --- |
| JavaScript async (`promises`, `async/await`, `fetch`) | Bridge Stage 1 (current) | Blocks React API calls and Node; needed before everything else |
| React (plain JS) | Bridge Stage 1 (releases practice build) | Learn concepts in plain JS before adding TypeScript at M4 |
| Node.js + Express (plain JS) | Bridge Stage 2 | Build working backend skill before TypeScript / Orqestra |
| MongoDB + Mongoose (plain JS) | Bridge Stage 2 | Backend mini-build practice |
| TypeScript | Bridge Stage 3, then M1 (server) + M4 (client) | Learn one unfamiliar thing at a time; TS is new to the learner |
| Vitest + Supertest | M1 Task 2 (health test) — grows every milestone | Tests start with Orqestra code |
| Git + GitHub | Stage 4 (Git init + first commit) | Docs are ready; learner initializes when Orqestra work begins |
| JWT + bcrypt | M3 | Only when auth feature begins |
| React + TypeScript + Vite | M4 (after React JS practice in Stage 1) | Backend foundation first; TypeScript already learned in Stage 3 |
| Playwright | M4 (first UI flow) | Only once a real UI exists |
| GitHub Actions (CI) | After first push + tests (M1–M4) | Needs tests to run |
| Redis + BullMQ | M11 | Only when background work is genuinely needed |
| Socket.IO | M11 | Only after REST workflows work |
| Docker + Docker Compose | M13 (or earlier if needed) | Avoid extra complexity while learning basics |
| GitHub Actions / Slack **product integrations** | M12 | Core product features must exist first |

---

## 6. Task template (used for every task)

```md
### Task N — <name> (Milestone Mx)

**Why:** <problem this solves>
**Learn first:** <concepts, one at a time>
**Scope (only these files/changes):**
- ...
**Not in this task:** ...
**Acceptance criteria:**
- [ ] ...
**Visible demo (backend + UI):**
- Backend: request + command + expected status/body (+ log/DB if relevant) + failure case
- UI: route + action + visible before→after + Network tab (or "no UI yet — backend only")
**How to verify:**
- command + expected output
**Done when:** acceptance criteria pass + visible demo observed + learner explains the code + docs updated
```

---

## 7. Detailed Orqestra milestones

> These are plans, not permission to start. **M1–M4 stay blocked until Bridge
> Stages 1–3 (§2) are complete.** Only the task named in `docs/PROGRESS.md` may
> be implemented. Tasks inside a milestone may be split further when we get
> there.

### M0 — Documentation foundation ✅

Delivered in this setup:

- Folder structure (`client/`, `server/`, `docs/`, `scripts/`)
- `README.md`, `AGENTS.md`, `AI_CONTEXT.md`,
  `CHATGPT_PROJECT_CONTEXT.md`, `.gitignore`
- `docs/ARCHITECTURE.md`, `DATABASE.md`, `API.md`, `DEVELOPMENT_PLAN.md`,
  `LEARNING_NOTES.md`, `LEARNING_MAP.md`, `PROGRESS.md`, `DECISIONS.md`
- No code, no dependencies, no Git repo yet.

### M1 — Repo bootstrap + server skeleton 🚧 (blocked by Bridge Stages 1–3)

**Task 1 — Server skeleton with health endpoint** (spec in §8).

**Task 2 — First automated test**
- Add Vitest + Supertest; test `GET /api/v1/health` returns `200` with the
  expected JSON.
- Learn: what a test is, arrange/act/assert, why status + body are checked.
- Verify: `npm test` passes; intentionally break the route and see the test
  fail, then fix it.

**Task 3 — Error handling & 404 baseline**
- Add a not-found handler and a central error-handling middleware; test both.
- Learn: Express middleware chain and error-first middleware signature.

**Task 4 — Project config hygiene**
- `.env.example`, read `PORT` from env, scripts, README run instructions,
  decide/test TS dev runner. Record any tooling choice in `DECISIONS.md`.

### M2 — Database foundation 🚧 (after M1)

> In Bridge Stage 2 the learner already practised Atlas, Compass/`mongosh` and
> a plain-JS Mongoose CRUD API — M2 now applies that in TypeScript.

**Task 5 — Create MongoDB Atlas cluster + Compass connection** (Day 20).
- Learner creates cluster, DB user, network access, connects with Compass.
- No app code yet; understand what a connection string contains (never commit
  it).

**Task 6 — Mongoose connection module**
- Add `mongoose`, create `src/config/db.ts` with `connectDatabase()`, read
  `MONGO_URI` from env, fail with a clear message when missing/unreachable.
- Call it from `server.ts` before listening; graceful shutdown basics.
- Learn: schema-less docs vs Mongoose, connection lifecycle, why env URL.
- Verify: starts with valid URI, clear error with bad/missing URI; test with
  mocked connection or test DB (decide strategy in `DECISIONS.md`).

### M3 — Auth & organizations backend

Split into small tasks (each with concept → example → attempt → review):

1. `User` model basics + validation + unique email (learn schema/model first).
2. Password hashing with bcrypt; `POST /auth/register` + Supertest test.
3. `POST /auth/login` + JWT issuing; understand token parts and expiry.
4. Auth middleware + `GET /auth/me`; invalid/expired token tests.
5. `Organization` + `Membership` models; create-org service with owner
   membership; duplicate slug/transaction considerations (no premature
   abstraction).
6. Organization list/get + organization membership middleware.
7. Tests for all above + error cases (401/403/404/409) + docs update.

### M4 — React client foundation + auth

1. Scaffold Vite React TS client; explain folder structure and scripts.
2. Components/JSX/props/state basics using static screens (login form UI).
3. Controlled form + validation; API client module with `VITE_API_URL`.
4. Wire register/login to API; CORS configuration on server.
5. Auth state (context), protected route wrapper, logout, dashboard shell.
6. Token storage decision recorded in `DECISIONS.md` before implementation.
7. First Playwright smoke test (register → login → see dashboard).

### M5–M10 — feature milestones

Each feature milestone is delivered as backend first (model → service →
routes → tests) followed by frontend (API functions → components → page →
loading/error/empty states), in small tasks. Before starting each milestone:
confirm open decisions in `DECISIONS.md`, update `DATABASE.md`/`API.md` for
what will be built, and list the tasks.

### M11–M13

- **M11:** add Redis + Docker Compose (Redis only), BullMQ queue + worker for
  notifications/delayed work, Socket.IO org rooms for live approval/deployment
  updates. Each piece added only when the use case is ready.
- **M12:** GitHub Actions webhook → deployment status updates; Slack
  outgoing notifications. Keep first versions simple.
- **M13:** Playwright end-to-end coverage of critical flows, Docker Compose
  for full stack, GitHub Actions CI (typecheck, tests, builds), production
  environment setup and deployment, README finalization.

---

## 8. First Orqestra development task (Stage 4 — do not start yet)

> **This is NOT today's task.** Today's work is Bridge Stage 1 (§2). Start
> Task 1 only after Stages 1–3 are complete and `docs/PROGRESS.md` names it as
> the current task.

### Task 1 — Server skeleton with a health endpoint (M1)

**Status:** 🚧 Blocked — waiting for Bridge Stages 1–3 (JS async + React JS
practice, plain-JS Node/Express/MongoDB CRUD mini-build, TypeScript bridge).
No approval needed yet; it starts in Stage 4.

**Why:** Every feature later depends on a running Express server with a
healthy structure, TypeScript checking, a config system and a way to verify it
works. A health endpoint gives us a tiny, complete end-to-end slice (request →
Express → JSON response) to learn from before adding databases or auth.

**Concepts expected from the bridge (review only — already learned in Stages
1–3, one at a time with tiny examples):**

1. What Node.js is and how it runs a `.ts` file (runtime vs browser).
2. What `package.json` and npm scripts are; how to install a package.
3. TypeScript basics and what `tsconfig.json` does (Stage 3).
4. HTTP request/response, methods, status codes (200) (Stage 2).
5. What Express is: `app`, routes, handlers, `app.listen` (Stage 2).
6. Environment variables (`.env`, `PORT`) and why secrets are gitignored.

**Scope — create only these files in `server/`:**

```text
server/
├── package.json          # scripts: dev, typecheck, build, start
├── tsconfig.json         # strict, Node-compatible settings
├── .env.example          # PORT=4000 (no secrets committed)
└── src/
    ├── app.ts            # builds the Express app, defines GET /api/v1/health
    └── server.ts         # reads PORT, imports app, starts listening
```

Suggested behavior (exact code written by learner, guided by mentor):

- `GET /api/v1/health` → status `200`, body
  `{ "status": "ok", "service": "orqestra-api" }`.
- Unknown routes → `404` (basic default is fine for Task 1; fuller error
  middleware comes in Task 3).
- Server listens on `PORT` from env with a sensible default (e.g. `4000`).

**Not in this task:**

- No database, no Mongoose, no models.
- No authentication, no users, no organizations.
- No React/frontend.
- No Docker, Redis, Socket.IO, CI.
- No automated tests yet (Task 2 adds Vitest + Supertest).
- No extra dependencies beyond what Task 1 strictly needs (runtime:
  express; dev: typescript, tsx and type packages — exact list confirmed
  before install, with the why/without/with explanation).

**Acceptance criteria:**

- [ ] `server/` has the files above and nothing outside scope.
- [ ] `npm run dev` starts the server and logs the port.
- [ ] `curl http://localhost:4000/api/v1/health` returns HTTP 200 and the
      expected JSON body.
- [ ] Unknown route returns HTTP 404.
- [ ] `npm run typecheck` passes with no errors.
- [ ] Reading `PORT` from `.env` works (and `.env` is not committed).
- [ ] Learner can explain, line by line: how the request reaches
      `GET /api/v1/health`, what Express does, what TypeScript compiled, and
      why `.env` stays out of Git.
- [ ] Visible demo observed: the `curl -i` request shows HTTP 200 and the
      JSON body; the unknown route shows 404; the terminal logs the listening
      port. (No UI exists in Task 1 — state explicitly: "Backend only; React
      UI arrives in M4.")
- [ ] `docs/PROGRESS.md` and `docs/LEARNING_NOTES.md` updated with evidence,
      including the demo output.

**How to verify:**

```bash
cd server
npm run dev
# in another terminal:
curl -i http://localhost:4000/api/v1/health
# expect: HTTP/1.1 200 OK + {"status":"ok","service":"orqestra-api"}
curl -i http://localhost:4000/does-not-exist
# expect: HTTP/1.1 404 ...
npm run typecheck
# expect: no errors
```

**Visible demo format for Task 1 (backend only):**

```md
**Changed:** server/... files + GET /api/v1/health route
**Backend demo:** npm run dev → "listening on 4000"; curl -i .../api/v1/health
  → HTTP/1.1 200 OK + {"status":"ok","service":"orqestra-api"}; curl -i
  .../does-not-exist → HTTP/1.1 404
**UI demo:** none yet — backend-only milestone; React UI starts in M4
**Failure check:** unknown route → 404; missing PORT falls back to default
**Try it yourself:** change the JSON response message, restart, re-run curl
```

**Next task after this:** Task 2 — add Vitest + Supertest and write the first
automated test for `/api/v1/health`.
