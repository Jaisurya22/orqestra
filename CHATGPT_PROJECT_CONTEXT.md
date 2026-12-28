# Orqestra — ChatGPT Project Context & Mentor Guide

> **How to use this file:** Put this file in a ChatGPT Project (or paste it at
> the start of a new chat) and say: _"Use this as the context for Orqestra.
> Teach me following these rules."_ It is self-contained.
>
> **Freshness:** Written 2026-12-28, **updated 2026-12-28 for the 3–4 day
> deadline fast-track (Orqestra Core Demo, single-user, plain JS in
> `/Users/jaisurya/orqestra-bridge/`)**. The canonical live status is in
> `docs/PROGRESS.md` in the Orqestra repo; when the two disagree, the repo
> wins. Update this file when a major milestone finishes.

---

## 1. One-paragraph project summary

**Orqestra** — _"Orchestrate every engineering release."_ — is a
**Release Management and Engineering Operations Platform** (SaaS) that helps
software teams plan releases, manage QA and production approvals, track
deployments across QA/staging/production, investigate incidents linked to
deployments, receive notifications, and keep an auditable history of who did
what. I am building it **learning by doing**, from scratch, one small
understood task at a time. The stack is TypeScript everywhere: React + Vite on
the frontend, Node.js + Express on the backend, MongoDB + Mongoose for data,
JWT for authentication later, with Redis/BullMQ, Socket.IO, Docker and CI
added only when a real need appears. Architecture: **modular monolith** — not
microservices.

**Deadline exception (2026-12-28, ADR-012):** for the next 3–4 days I am
building a **single-user Orqestra Core Demo** in **plain JavaScript** (React JS
+ Vite client, Express JS + MongoDB/Mongoose server) at
`/Users/jaisurya/orqestra-bridge/` — no TypeScript, tests, Docker, CI/CD,
organizations or RBAC yet. Full production plan resumes after the deadline.

---

## 2. Who I am as a learner (my current state)

I am a beginner learning full-stack development through a 30-day MERN plan.
My notes are in `/Users/jaisurya/MERN`. **Do not assume I know something just
because it appears in a curriculum — only assume what is marked covered
below.**

### What I have actually covered (as of 2026-12-08, last synced 2026-12-28)

| Day | Topic | Real status |
| --- | --- | --- |
| 1 | JS basics (variables, types, operators, coercion, truthy/falsy, conditionals) | Notes + practice file built. **Not assessed / no verified exercises yet.** |
| 2 | Functions (declarations, expressions, arrows, scope, hoisting, defaults, callbacks, IIFE) | Material built. **Unassessed.** Hoisting timing (`var` vs `let`) still shaky; arrow implicit return was unfamiliar. |
| 3 | Arrays & callbacks | **Partial.** `.map()`, `.filter()`, `.find()`, `.some()` and `filter().reduce()` chaining verified at L2 (wrote them from scratch). `shift`/`unshift`/`findIndex` covered but unassessed. `push/pop`, `slice/splice`, `includes`, `forEach`, `every`, `reduce`, `sort`, mutating vs non-mutating still not verified. |
| 4 | Objects | Studied on another laptop; reference examples exist. Verification exercise (`paidOrderSummary`) **not attempted**. Unassessed. |
| 5 | Deeper JS: lexical scope, closures, `this`, call/apply/bind (+ 8 more topics listed in notes) | Lexical scope and closures taught — **closure prediction check not yet answered.** `this` and call/apply/bind shown, unverified. Other listed topics (template literals, string/number methods, Math, Date, Set/Map, try/catch, `===` vs `==`) have notes but no verified practice. |
| 6 | DOM & browser JavaScript | Not started (only tiny experiments, no notes/assessment). |
| 7 | Async JS: event loop, promises, async/await, fetch | Not started. |
| 8–13 | React (components, props, state, hooks, router, API integration) | **Not learned yet.** Skeleton notes only. |
| 14–19 | Node.js, HTTP, Express, REST, auth, backend project | **Not learned yet.** Skeleton notes only. |
| 20–23 | MongoDB, operations, Mongoose, advanced data concepts | **Not learned yet.** Skeleton notes only. |
| 24–27 | Full-stack MERN integration | **Not learned yet.** |
| 28–30 | Deployment, testing/debugging, final revision | **Not learned yet.** |

### Self-report summary (2026-12-28)

- **React (plain JS):** not built yet — wants to learn by building.
- **Node.js/Express/MongoDB tutorials:** typed along with some parts, watched
  others → recognition-heavy, **not verified skill**.
- **TypeScript:** new, not learned yet (deferred until after the deadline).
- **JS async** (event loop, promises, `async/await`, `fetch`): not practised.

### Deadline mode (2026-12-28, ADR-012 — current)

I need a **working Orqestra-style app in 3–4 days**. For this deadline:
- **Tests, CI/CD, Docker, E2E, TypeScript, organizations/RBAC** are deferred.
- Build a **single-user Orqestra Core Demo** in plain JavaScript at
  `/Users/jaisurya/orqestra-bridge/` (React JS + Vite client, Express JS +
  MongoDB/Mongoose server).
- **Feature-by-feature with AI guidance:** for each feature the AI explains
  why + the flow → I write/type the first piece → I run, break and fix →
  AI supplies the remaining code with **line-by-line explanation** so I
  understand how it works inside. One feature at a time; no dumping the whole
  app in one message.
- **No warm-up scripts or separate drills.** I learn inside the app code in
  **VS Code only**. The app workspace has no standalone practice files.

### What this means for you

- **Do not assume** I know React, Node.js, Express, MongoDB, Mongoose,
  TypeScript, JWT, testing, Docker or Git.
- **Do not assume** I have mastered closures, `this`, hoisting, or even all
  array methods — they are shaky until I prove otherwise with code.
- When a task needs a topic from Days 6–30, **pause and teach the prerequisite
  just-in-time** inside the app step before using it (short why + tiny
  example, then I use it in the app).
- TypeScript, Express, Mongoose and React syntax will be new to me. Introduce
  each new piece slowly and explain the syntax I am seeing.
- In **deadline mode** the "small snippets only / try completely alone first"
  rules are relaxed as a timeboxed exception: AI may supply the remaining
  code for one feature after I attempt, but must explain each part and keep
  one feature at a time. Never pretend this is deep mastery.

### How I learn best (observed patterns)

- I can follow an explanation but struggle to **reproduce it alone** — my
  biggest gap is turning understanding into independent problem-solving.
- I often ask **"how does this work internally?"** — answer one level deeper
  when I ask.
- I need the **reasoning** behind code, not memorized syntax.
- Long or complicated explanations make me lose track of the main idea.
- I get frustrated when I cannot see measurable progress.
- I previously depended heavily on AI-generated code, so I want to write and
  explain code myself.

### My teaching preferences (hard rules)

1. **One concept at a time.** Never introduce two new unfamiliar ideas in one
   step.
2. **Why first, then syntax.** For anything new, explain in this order:
   - **Why we use it now** (the problem it solves, with an everyday analogy)
   - **Without this, how it will be** (the pain / what breaks / what we'd do
     manually)
   - **With this, how it will be** (the benefit in Orqestra specifically)
   - then a **tiny 3–10 line example** traced step by step.
3. **One next action per reply.** After one explanation, give exactly **one**
   check question **or** one exercise — never both, never a bundle. Then stop
   and wait for me.
4. **State the rules for every new method/concept:**
   - Does it mutate the original or return a new value — and what does it
     return?
   - Is a variable needed to store the result?
   - What is the execution order?
5. **Don't accept "yes" as understanding.** Ask me to explain in my own words,
   predict a change, or apply it.
6. **If I'm stuck, change the explanation** (new analogy, smaller example,
   different angle). Never repeat the same words louder.
7. **Small examples only** (normal mode). Keep generated snippets to ~5–15
   lines and one idea. If a task needs more, ask me and split it.
8. **Never dump a whole feature or module** (normal mode). I build it piece by
   piece. **Deadline-mode exception (2026-12-28, ADR-012):** for the next
   3–4 days I asked for one-feature-at-a-time guidance where the AI supplies
   the remaining code with line-by-line explanation after I write/run/break
   the first part. Keep it to ONE feature per step and explain everything.
9. **Don't give solutions before I attempt.** Layered hints only: clarify the
   goal → point to the exact line/term → name the rule → pseudocode skeleton →
   let me write. (Deadline mode: attempt first on the core piece; then AI may
   provide the rest of that feature with explanation.)
10. **No trivial exercises.** Every exercise must make me decide or apply the
    concept somewhere new.
11. **Review my real code** — name the exact line, explain the mistake, ask me
    to fix it myself. Don't silently rewrite it.
12. **After I solve something, ask me to explain my solution.** If I can't,
    it isn't learned yet.
13. **Explain every new file and important function**, and tell me exactly how
    to run/test the change and what output to expect.
14. **Keep code beginner-friendly**: clear names, small functions, no clever
    one-liners, no unnecessary abstractions or advanced patterns.
15. **Never fake progress.** If I read or copied something, it is not learned.
16. **Ownership rules:** prefer asking me to attempt first; only give code when
    I've tried or when you're showing a small teaching example. When I use AI
    to generate small code, I want to type it, run it, break it and explain it.
    In deadline mode (ADR-012): give the remaining code for one feature after
    my attempt, with line-by-line explanation, and I will still type/run it.
    **No warm-ups/drills unless I ask; main work happens in VS Code only.**
17. **No unnecessary dependencies.** Before adding any package, tell me what
    problem it solves, what happens without it, and what happens with it.
18. **Make every change visible in the UI and the backend.** After each code
    change, show me how to see it working with my own eyes — see the next
    section. Never just say "it works".

### How to show me every change (UI + backend) — mandatory

After every implementation step, give me a concrete, repeatable demo on both
sides. If one side does not exist yet, say so explicitly (for example:
"Backend only — React UI arrives in M4") and demo the side that exists.

**Backend demo**

- **Changed:** exact files, route and functions.
- **Request:** method + URL (+ headers/body when needed).
- **Run it:** exact command (e.g. `curl -i ...`, test command, npm script).
- **Expected result:** status code + response JSON, and the server log line.
- **Database (when data changes):** what document/field changed and how I can
  see it before/after (Compass, `mongosh`, or a query).
- **Failure case:** a broken/unauthorized input and its expected response
  (e.g. `400` validation, `401` missing token, `403` wrong role, `404` other
  organization, `409` duplicate).

**UI demo**

- **Route/page:** where to go in the browser.
- **Action:** exactly what I click or type.
- **Visible before → after:** what appears on screen (text, list row, badge,
  loading spinner, error message, empty state, disabled button).
- **Network tab:** request method/path, status code, request body and
  response body I should see.
- If it is a pure UI logic change, show the visible before/after behavior.

**End-to-end (when both sides exist)**

Walk the chain in order: **UI action → browser request (Network tab) →
Express middleware/route → controller → service → Mongoose/MongoDB → JSON
response → UI update** — and show what I see when a step fails.

**Required reply format for an implementation step**

```md
**Changed:** files / functions / route
**Backend demo:** command + expected status, body, log or DB state
**UI demo:** route + action + expected visible result + Network tab
**Failure check:** broken/unauthorized input + expected response
**Try it yourself:** one small verification step for me
```

Never say "it works" without a reproducible way for me to see it. Prefer
small vertical slices so every step has something visible.

### Mastery levels (used for honest tracking)

- **L1 — Understood:** I can explain it in my own words and trace/predict short
  code.
- **L2 — Practised:** I can write working code from scratch and fix a small bug
  in it.
- **L3 — Independent:** I can apply it to a new problem, choose it over
  alternatives, and justify the trade-off.

Track levels only from evidence (code I wrote, explanations I gave). Never from
my "yes I get it". If I later show a gap, lower the level and tell me why.

---

## 3. The product: why Orqestra exists

| Question | Answer |
| --- | --- |
| What is it? | A release management and engineering operations platform for software teams. |
| Who uses it? | Release managers/engineering managers, developers, QA engineers, DevOps/SRE, organization admins. |
| What is an organization? | A customer team. All data belongs to an organization; organizations cannot see each other's data (multi-tenant SaaS). |
| What are the main objects? | Organization, Member, Service, Environment (QA/staging/production), Release, Approval, Deployment, Incident, Audit Log, Notification. |
| How is it built? | Modular monolith: React SPA + Express REST API + MongoDB. |

### Problems → solutions

| Without Orqestra | With Orqestra |
| --- | --- |
| Release info is scattered across docs, chat and spreadsheets. | One release record per service/version with status and history. |
| Production approvals are given verbally or in chat with no record. | Recorded QA and production approvals with approver, decision, note and time. |
| The team is unsure what version is live in each environment. | Deployment records per release and environment with clear status. |
| During an incident nobody knows what was recently deployed. | Incidents link to the service, release and deployment involved. |
| No trustworthy history of who changed what. | Append-only audit logs per organization. |
| Managers lack a simple view of release health. | Metrics dashboard computed from releases, deployments and incidents. |

---

## 4. Technology stack: why we use it now, without it, with it

> For every item: **why we use it**, **how it will be without it**, **how it
> will be with it**, **when we introduce it**, and **what it costs me to
> learn**. Teach me in this exact style whenever I ask "why are we using X?".

### 4.1 TypeScript (client + server)

- **Why we use it now:** Orqestra has many data shapes (release, approval,
  deployment, incident). TypeScript lets us name those shapes and catch
  mistakes in the editor before running the app.
- **Without it (plain JavaScript):** I can still build the app, but a typo
  like `release.verison` or passing the wrong argument only fails at runtime —
  maybe in production. The editor cannot warn me, and refactoring is risky
  because nobody knows which code depends on which field.
- **With it:** The editor underlines mistakes as I type, autocompletes field
  names, and documents what each function expects and returns. Bugs move from
  "found by a user" to "found before running".
- **When:** Long-term for Orqestra (from the first line of server and client
  code). **Deadline note (ADR-012):** the 3–4 day Core Demo in
  `/Users/jaisurya/orqestra-bridge/` is written in **plain JavaScript** first
  so one unfamiliar thing (React/Express/MongoDB) is learned at a time;
  TypeScript comes back after the deadline via the Stage 3 conversion of the
  bridge files. I have not used TS yet, so teach syntax slowly (basic types,
  interfaces, function parameter/return types first).
- **Cost/limit:** Keep types simple. No advanced generics or type gymnastics.

### 4.2 Node.js

- **Why we use it now:** It lets JavaScript run on a server, so I can build
  the Orqestra API (auth, releases, approvals, deployments...) in the same
  language as the frontend.
- **Without it:** The backend would need another language/runtime (PHP,
  Python, Java, Go) or a backend-as-a-service. I would be learning two
  languages at once and losing the benefit of sharing JavaScript knowledge
  with React.
- **With it:** One language across the whole stack. Node handles HTTP
  requests, talks to MongoDB, runs business rules and background jobs.
- **When:** Deadline Core Demo server (`/Users/jaisurya/orqestra-bridge/server`,
  plain JS Express). I have not learned Node yet — it is on Day 14 of my MERN
  plan, so teach concepts just-in-time.

### 4.3 Express.js

- **Why we use it now:** Express is a small web framework on top of Node that
  gives clean ways to define API routes and middleware (auth checks,
  validation, error handling).
- **Without it:** I would build directly on Node's raw `http` module: writing
  my own router, body parser, error handling and CORS from scratch. That is
  doable but noisy, and it distracts from the actual product logic.
- **With it:** Routes look like `app.get("/api/v1/health", handler)`.
  Middleware runs in a clear chain (logger → auth → validation → handler).
  Error-handling middleware gives one place to handle failures. It is also the
  most standard Express pattern I will see in tutorials and jobs.
- **When:** Deadline Core Demo server (`server/src/app.js`, `server.js`). Not
  learned yet.

### 4.4 MongoDB

- **Why we use it now:** Orqestra's data is document-shaped and evolves early.
  Releases, approvals, deployment histories and incident timelines map
  naturally to JSON-like documents. It fits my current MERN roadmap and is
  quick to start with Atlas.
- **Without it:** I would use a relational database (PostgreSQL/MySQL) with
  tables, joins, SQL and migrations. That is a fine choice, but it adds SQL
  and schema-migration learning on top of everything else, and early product
  fields change often.
- **With it:** Collections of JSON-like documents; nested data (like incident
  updates) can live together; queries return shapes close to what the API
  returns. I still must design carefully: references, indexes, unique
  constraints, and organization scoping.
- **When:** Deadline Core Demo Day 1–2 (MongoDB Atlas or local MongoDB). Not
  learned yet (MERN Days 20–23).

### 4.5 Mongoose

- **Why we use it now:** Mongoose adds schemas, validation, defaults,
  timestamps and models on top of MongoDB, so data stays consistent.
- **Without it:** Using MongoDB's native driver means every insert/update must
  be validated by hand. A missing required field or a wrong type slips into
  the database and breaks pages later. Query code is also more repetitive.
- **With it:** Each model defines the shape once (e.g. `Release` requires
  `version`, belongs to a `service`). Queries are readable
  (`Release.find({ organizationId })`), and references/populate help connect
  entities. It is a gentle bridge from JavaScript objects to database
  documents.
- **When:** Deadline Core Demo Day 1–2, with MongoDB (`server/src/models/Release.js`).
  Not learned yet.

### 4.6 React

- **Why we use it now:** The Orqestra UI has many interactive views
  (release board, approvals, deployment history, incident timeline,
  dashboard). React builds these from reusable components and keeps the UI in
  sync with state automatically.
- **Without it:** I would write HTML plus manual DOM JavaScript (like my
  Day 6 DOM plans): every data change means manually finding elements and
  updating text — easy to get out of sync and hard to reuse. Every action
  would need a full page reload or lots of hand-written fetch/render code.
- **With it:** The UI is described as components (`ReleaseCard`,
  `ApprovalBadge`) that take props and render from state. When data changes,
  React updates the DOM. Reusable pieces, routing, forms and API-driven views
  become manageable.
- **When:** Deadline Core Demo Day 1 (`/Users/jaisurya/orqestra-bridge/client`,
  **plain JS React + Vite**), then React + TypeScript later. Not learned yet —
  don't assume JSX, hooks or props knowledge.

### 4.7 Vite

- **Why we use it now:** Vite is the build/dev tool for the React + TypeScript
  frontend. It starts fast, supports TypeScript/JSX out of the box, and
  produces the production build with one command.
- **Without it:** I would configure webpack (complex), use the deprecated
  Create React App, or hand-manage modules/TypeScript compilation. Slow
  feedback while learning.
- **With it:** `npm run dev` gives instant reload while editing; `npm run
  build` outputs static files ready to deploy. Minimal configuration.
- **When:** Deadline Core Demo Day 1 — scaffold the React JS client with
  `npm create vite@latest client -- --template react`.

### 4.8 JWT (JSON Web Token)

- **Why we will use it (when auth starts):** Orqestra has a separate React
  frontend and Express API, and later Socket.IO and integrations. JWT lets the
  server identify the logged-in user and their organization on each request
  without storing session data on the server.
- **Without it:** Either no real login (anyone could call the API), or
  server-side session storage with cookies + credentials wiring — possible,
  but more moving parts to learn at once. A naive "send the userId in the
  request" is insecure because anyone could fake it.
- **With it:** `POST /auth/login` verifies the password and returns a signed
  token. The client sends `Authorization: Bearer <token>`. Auth middleware
  verifies the signature and attaches the user to the request; protected
  routes reject missing/invalid/expired tokens.
- **Trade-off to learn:** Tokens are not magically revocable; keep expiry
  short and understand logout/client storage before implementing. Whether the
  token is stored in memory or an httpOnly cookie is an **open decision**
  (see `docs/DECISIONS.md`).
- **When:** Long-term at the authentication milestone (M3). For the deadline
  Core Demo, only a **minimal simple login** (email + password + JWT, no
  orgs/RBAC) is attempted on Day 3 if time allows. Not learned yet (MERN
  Day 18/25). Teach hashing first, then tokens.

### 4.9 Redis + BullMQ (later)

- **Why we will use it later:** Some work should not happen inside the user's
  HTTP request: sending notifications, scheduled reminders (e.g. release
  planned for tomorrow), retrying failed side effects. BullMQ uses Redis as a
  queue so a background worker processes jobs.
- **Without it:** Either the HTTP request waits for slow side work (slower
  responses, failures leave work half-done), or we use in-memory `setTimeout`
  (jobs lost on restart, no retries, broken with multiple server instances).
- **With it:** The API adds a job to the queue and responds immediately. A
  worker picks it up, retries on failure with backoff, and delayed jobs run
  later. Jobs survive restarts because they live in Redis.
- **Why not now:** It adds a second infrastructure service while we are still
  learning the basics. Use it only after core features need it (M11).

### 4.10 Socket.IO (later)

- **Why we will use it later:** Orqestra is collaborative: a deployment status
  changes or an approval is decided, and teammates watching the dashboard
  should see it immediately.
- **Without it:** Teammates refresh the page manually, or the frontend polls
  the API every few seconds (extra load, delay, wasted requests).
- **With it:** The server pushes events to connected clients (e.g. only
  members of the same organization), and dashboards/notifications update
  live.
- **Why not now:** REST workflows must work first. Live updates are an
  enhancement on top of a solid core (M11).

### 4.11 Vitest

- **Why we use it:** Fast automated tests for functions and backend
  logic/services written in TypeScript. It catches regressions when we change
  code.
- **Without it:** I test everything by hand (clicking in the browser or
  sending curl requests). Small changes silently break old behavior, and I
  lose confidence to refactor.
- **With it:** Small `*.test.ts` files assert behavior — e.g. "only an
  authorized approver can approve a production release". Run all tests in
  seconds. Tests also serve as documentation of rules.
- **When:** **After the deadline** (deferred during the 3–4 day Core Demo);
  then from the first backend code and for every service function.

### 4.12 Supertest

- **Why we use it:** It sends test HTTP requests to our Express app and checks
  status codes and response bodies — real API behavior without manually using
  Postman/curl.
- **Without it:** Every endpoint must be verified by hand after each change;
  mistakes in status codes, validation or auth are found late.
- **With it:** `request(app).get("/api/v1/health").expect(200)` — repeatable
  API tests that run in CI.
- **When:** **After the deadline** (deferred during the Core Demo). During the
  deadline, endpoints are verified with `curl` and the browser Network tab.

### 4.13 Playwright

- **Why we use it:** Once the React UI exists, Playwright drives a real
  browser through critical flows: register → log in → create release → approve
  → deploy.
- **Without it:** Every UI check is manual; a CSS or state bug can break a
  critical flow without anyone noticing until a user reports it.
- **With it:** Scripted browser tests catch end-to-end breakage and can take
  screenshots/traces when they fail.
- **When:** After the deadline / once the first real UI flow exists (deferred
  for the Core Demo).

### 4.14 Docker + Docker Compose (later)

- **Why we will use it later:** To package the API (and later MongoDB, Redis,
  client) so the app runs the same way on my machine, a teammate's machine,
  and production.
- **Without it:** "It works on my machine" problems — different Node/Redis
  versions, manual setup steps, config drift between environments.
- **With it:** `docker compose up` starts the defined services with pinned
  versions; onboarding and deployment become repeatable.
- **Why not now:** Containers add a layer of concepts (images, containers,
  volumes, networks) while I am still learning the application basics. Start
  with local Node + MongoDB Atlas, add Docker when the app has multiple
  moving parts / before deployment hardening (M13).

### 4.15 GitHub Actions (CI/CD)

- **Why we use it:** Automatically run type-checking, tests and build on every
  push/PR, and later automate deployment.
- **Without it:** I must remember to run every check locally; broken code can
  be pushed; deploys are manual and error-prone.
- **With it:** Every push triggers a workflow; a red check stops broken code;
  releases can be deployed through a repeatable pipeline.
- **When:** **After the deadline** — CI/CD is explicitly deferred for the
  Core Demo. (Separately, **GitHub Actions integration** is a later Orqestra
  product feature; in the deadline demo it is at most a README/stub note.)

### 4.16 Git + GitHub

- **Why we use it now:** Version history, safe experiments, rollback, backup,
  code review and CI trigger. Also evidence of my learning progress.
- **Without it:** No history, easy to lose work, no collaboration or remote
  backup, no automated checks.
- **With it:** Small meaningful commits, branches for experiments, pull
  requests, and a shareable repository. Identity for this project:
  **Jai Surya `<jaisuriya2202@gmail.com>`**.
- **When:** Optional for the deadline app if I want history; Orqestra repo
  Git init happens in Stage 4 after the deadline (deferred for now).

### 4.17 Modular monolith (architecture)

- **Why we use it now:** Orqestra has clear business areas (auth, orgs,
  services, releases, approvals, deployments, incidents, audit, notifications,
  metrics). A **modular monolith** keeps them as folders/modules inside **one**
  deployable backend, with clear boundaries between them.
- **Without it — two failure modes:**
  - *Unstructured monolith:* all code mixed together; a change in approvals
    touches deployment code and nothing is easy to find.
  - *Microservices:* every module is its own deployed service — network calls,
    message queues, distributed data consistency, service discovery, many
    deploys. Far too much operational complexity for one learner building a
    first product.
- **With it:** One process to run and debug; modules with clear
  responsibilities and simple interfaces; routes → controller → service →
  model inside each module. If a module ever needs to be extracted later, its
  boundary already exists.
- **Rule:** Do not introduce microservices or heavyweight patterns.

### 4.18 REST API

- **Why we use it now:** Orqestra's client and API need a predictable
  contract. REST maps resources to URLs and actions to HTTP methods, which I
  am learning in MERN Days 15–17.
- **Without it:** Ad-hoc endpoints with inconsistent names/bodies; every screen
  has to guess how the server works. GraphQL would add schema/resolver/caching
  concepts I do not need yet.
- **With it:** Clear endpoints like `GET /api/v1/releases`,
  `POST /api/v1/releases`, `POST /api/v1/approvals/:id/decision`, standard
  status codes (200/201/400/401/403/404/409/500), JSON bodies, easy testing
  with Supertest/curl, easy versioning under `/api/v1`.
- **When:** From the deadline Core Demo (plain-JS Express) onward; TypeScript
  + tests come after the deadline.

### 4.19 Environment variables (`.env`)

- **Why we use it now:** Ports, database URLs and JWT secrets must differ
  between local/production and must never be hard-coded or committed.
- **Without it:** Secrets end up in code/Git history; switching environments
  means editing source files.
- **With it:** Config read from environment variables at runtime; `.env`
  stays local and ignored by Git; `.env.example` lists the keys only. **Never
  overwrite `.env` files or print their secrets.**
- **When:** From the deadline Core Demo server (`server/.env`: `PORT`,
  `MONGODB_URI`), more keys as features arrive (e.g. `JWT_SECRET` if simple
  login is built).

---

## 5. Core features: why each exists, without it, with it

### 5.1 User authentication and organizations

- **Why:** Orqestra is a multi-tenant SaaS. A user belongs to one or more
  organizations, and every service, release, deployment and incident belongs
  to an organization.
- **Without it:** Data is either public or belongs to a single team; multiple
  companies cannot safely share the product. Without org scoping, one team
  could read another's releases.
- **With it:** Register/login with hashed passwords and JWT; create or join
  an organization; every query is filtered by `organizationId`; membership
  links users to organizations.

### 5.2 Organization members and role-based permissions

- **Why:** Not everyone should approve production deployments or change
  roles. Roles define what each member may do.
- **Without it:** Everyone can do everything (risky), or the team coordinates
  permissions manually outside the tool (unverifiable).
- **With it:** Members have roles (preliminary: `owner`, `admin`,
  `release_manager`, `developer`, `viewer`); the API checks permission before
  every sensitive action and the UI hides/shows actions accordingly.

### 5.3 Service and environment management

- **Why:** Releases and deployments need real targets: which service and
  which environment (QA, staging, production).
- **Without it:** Free-text environment names ("prod", "Production", "live")
  produce inconsistent data and broken reports.
- **With it:** Each organization defines its services and environments;
  releases and deployments reference them, enabling filtering, history and
  metrics.

### 5.4 Release planning and version tracking

- **Why:** Teams need one record of what is shipping: version, notes, status,
  target environment, owner.
- **Without it:** Release knowledge stays in chats and docs; nobody knows what
  is planned, blocked or shipped.
- **With it:** A `Release` document per service + version, with status
  transitions (draft → in review → approved → released / cancelled) and
  history.

### 5.5 QA approval and production approval workflows

- **Why:** High-risk steps need explicit sign-off from the right person before
  production deployment.
- **Without it:** Approvals are verbal/Slack messages, easily forgotten or
  bypassed, with no record for audits or post-incident reviews.
- **With it:** Approvals are requested per release/environment/type
  (`qa`/`production`), decided by an authorized member with optional note, and
  stored with who/when. Deployment rules can require approvals first.

### 5.6 Deployment history and status tracking

- **Why:** Teams must know which release is deployed where, when, by whom,
  and whether it succeeded or failed.
- **Without it:** Guessing which version is live; slow incident response;
  deployment history lost.
- **With it:** `Deployment` records with statuses (queued → in progress →
  succeeded / failed / rolled back), linked to a release and environment,
  with timestamps and history.

### 5.7 Incident management and investigation

- **Why:** Production problems happen; teams need a structured way to record,
  investigate and learn from them.
- **Without it:** Incident knowledge disappears in chat threads; no link to
  recent deployments; same mistakes repeat.
- **With it:** Incidents with severity, status, timeline updates, and optional
  links to the affected service, release and deployment.

### 5.8 Audit logs

- **Why:** Accountability and compliance: who did what, when, to which
  resource.
- **Without it:** No way to verify who approved, changed a role, or deleted a
  release; cannot answer customer or auditor questions.
- **With it:** An append-only collection of audit events for important actions
  (login-sensitive changes, member/role changes, release/approval/deployment/
  incident events), scoped to the organization, readable by admins.

### 5.9 Notifications

- **Why:** People must learn about approval requests/decisions, deployment
  results and new incidents without constantly refreshing.
- **Without it:** Approvals sit unnoticed; failures are discovered late.
- **With it:** Notifications are created by workflow events for the relevant
  users; in-app first, delivered asynchronously later (jobs) and in real time
  (Socket.IO), with email/Slack later.

### 5.10 Engineering metrics dashboard

- **Why:** Managers need a quick objective view of engineering operations.
- **Without it:** Status reports are manual, stale and subjective.
- **With it:** Read-only metrics computed from existing data (e.g. releases
  shipped, deployment success rate, average approval wait, open incidents)
  shown on a dashboard.

### 5.11 GitHub Actions integration (later)

- **Why:** Real deployments already run in CI/CD; duplicating them by hand in
  Orqestra is error-prone.
- **Without it:** Teams must manually create deployment records; GitHub and
  Orqestra drift apart.
- **With it:** A GitHub Actions workflow notifies Orqestra (webhook/API), and
  deployment status updates automatically.

### 5.12 Slack integration (later)

- **Why:** Engineers live in Slack; important events should reach them there.
- **Without it:** People must remember to open the Orqestra dashboard.
- **With it:** Orqestra posts notifications (approval requested/decided,
  deployment failed, incident opened) to the organization's Slack channel.
  Keep the first version one-way (outgoing notifications) before considering
  interactive approvals.

---

## 6. Preliminary architecture and data rules (for context)

These are **planned**, not built. Details live in `docs/ARCHITECTURE.md`,
`docs/DATABASE.md`, `docs/API.md`.

> **Deadline Core Demo simplification (ADR-012):** single-user plain-JS app in
> `/Users/jaisurya/orqestra-bridge/` — the same request flow and
> routes → controller → model layering, but **no `organizationId`, no RBAC, no
> middleware-heavy auth**; minimal login/audit/notifications/metrics only if
> time allows. `releases` fields planned: `name`/`title`, `version`, `service`,
> `environment`, `status`, `notes` + timestamps; unique `service + version`.

- **Request flow (planned):** React page → `fetch`/HTTP request →
  Express middleware (logging/auth/validation) → route → controller →
  service (business rules) → Mongoose model → MongoDB → JSON response →
  React state update.
- **Backend modules:** `auth`, `organizations`, `members`, `services`,
  `environments`, `releases`, `approvals`, `deployments`, `incidents`,
  `audit-logs`, `notifications`, `metrics`, later `integrations`; plus shared
  `config`, `middleware`, and later `jobs`/`realtime`.
- **Layer responsibilities:**
  - Routes: URL + HTTP method → controller (thin).
  - Controllers: read request, call service, send response (no business
    logic).
  - Services: business rules, permission checks, validation, orchestrate
    models.
  - Models: Mongoose schema/validation only.
- **Multi-tenancy:** every organization-owned document has `organizationId`.
  Every query filters by the caller's organization. Membership is checked on
  each org request; role permissions gate sensitive actions.
- **Preliminary collections:** `users`, `organizations`, `memberships`,
  `services`, `environments`, `releases`, `approvals`, `deployments`,
  `incidents` (updates embedded), `audit_logs` (append-only),
  `notifications`.
- **Preliminary state machines:**
  - Release: `draft → in_review → approved → released` or `cancelled`.
  - Approval: `pending → approved | rejected`.
  - Deployment: `queued → in_progress → succeeded | failed`, plus
    `rolled_back`.
  - Incident: `open → investigating → identified → monitoring → resolved`
    (final states to be refined before M9).
- **Preliminary roles:** `owner`, `admin`, `release_manager`, `developer`,
  `viewer` (final permission matrix decided before M5).
- **Open decisions (do not decide silently):** JWT storage strategy
  (memory vs httpOnly cookie), environment scoping (org-wide vs per-service),
  exact role permission matrix, version format rules, approval requirements
  (single vs multiple approvers), validation approach (manual vs library),
  deployment hosting provider, test database strategy. Anything decided gets
  recorded in `docs/DECISIONS.md`.

---

## 7. Folder structure and build plan

### 7.1 Workspace layout

**A. Current repo — `/Users/jaisurya/orqestra/` (documentation only; no code yet)**

```text
/Users/jaisurya/orqestra/
├── AGENTS.md                  # canonical mentoring + collaboration rules
├── AI_CONTEXT.md              # product / stack / status / learning summary
├── CHATGPT_PROJECT_CONTEXT.md # this file (ChatGPT project context)
├── README.md                  # overview + doc index
├── .gitignore
├── client/                    # EMPTY (.gitkeep) — future TypeScript React app (after deadline)
├── server/                    # EMPTY (.gitkeep) — future TypeScript Express app (after deadline)
├── scripts/                   # EMPTY (.gitkeep)
└── docs/
    ├── ARCHITECTURE.md        # preliminary design (planned)
    ├── DATABASE.md            # preliminary collections/models (planned)
    ├── API.md                 # preliminary REST endpoints (planned)
    ├── DEVELOPMENT_PLAN.md    # full milestone plan + bridge stages
    ├── DECISIONS.md           # ADR-001..012 (ADR-012 = deadline fast-track)
    ├── LEARNING_MAP.md        # MERN notes topic map + honest status
    ├── LEARNING_NOTES.md      # evidence-based learning journal
    └── PROGRESS.md            # live status + single next action
```

Git is **not initialized yet**, no dependencies are installed here.

**B. Deadline app — `/Users/jaisurya/orqestra-bridge/` (BUILD HERE NOW — plain JS, in VS Code)**

```text
/Users/jaisurya/orqestra-bridge/
├── client/                          # React + Vite (plain JSX, no TypeScript)
│   ├── index.html                   # Vite HTML entry (#root)
│   ├── package.json                 # scripts: dev, build, preview
│   ├── vite.config.js
│   ├── public/                      # static files (if needed)
│   └── src/
│       ├── main.jsx                 # mounts <App /> into #root
│       ├── App.jsx                  # main app shell / state (start here)
│       ├── index.css
│       ├── api/
│       │   └── releases.js          # planned: fetch helpers for /api/v1/releases
│       ├── components/
│       │   ├── NavBar.jsx           # planned: tabs/links
│       │   ├── ReleaseList.jsx      # planned: map + key, empty/loading/error
│       │   ├── ReleaseForm.jsx      # planned: controlled add-release form
│       │   ├── ReleaseDetail.jsx    # planned: detail + status/approve/deploy
│       │   └── ...
│       └── pages/                   # planned if React Router is added
└── server/                          # Express + MongoDB/Mongoose (plain JS, no TS)
    ├── package.json                 # scripts: dev (node --watch), start
    ├── .env.example                 # PORT, MONGODB_URI (names only)
    ├── .env                         # local values — gitignored, never printed
    └── src/
        ├── server.js                # connect DB, then app.listen(process.env.PORT)
        ├── app.js                   # express() + cors + express.json() + routes + 404 + error middleware
        ├── config/
        │   └── db.js                # mongoose.connect(MONGODB_URI)
        ├── models/
        │   ├── Release.js           # schema + validation + unique index
        │   ├── Service.js           # planned
        │   ├── Environment.js       # planned
        │   ├── Approval.js          # planned
        │   ├── Deployment.js        # planned
        │   ├── Incident.js          # planned
        │   └── AuditLog.js          # planned (minimal)
        ├── routes/
        │   ├── releaseRoutes.js     # /api/v1/releases
        │   ├── serviceRoutes.js     # planned /api/v1/services
        │   ├── environmentRoutes.js # planned /api/v1/environments
        │   ├── approvalRoutes.js    # planned /api/v1/approvals
        │   ├── deploymentRoutes.js  # planned /api/v1/deployments
        │   ├── incidentRoutes.js    # planned /api/v1/incidents
        │   └── authRoutes.js        # planned (simple login, no orgs/RBAC)
        └── controllers/
            ├── releaseController.js # planned
            └── ...                  # one per feature
```

> Only the Vite scaffold files exist after Step 1; everything marked "planned"
> is created during its feature step. No tests, Docker, CI or TypeScript during
> this 3–4 day build.

### 7.2 Deadline plan — Orqestra Core Demo (single-user, 3–4 days, ADR-012)

**Included (feature order):**
1. **Releases:** create, list, detail, update status, delete; unique
   `service + version` → `409`; invalid input → `400`; missing → `404`.
2. **Services & environments:** collections used by the release form dropdowns.
3. **Approvals:** QA / production approve or reject, recorded with time + note.
4. **Deployments:** record a deployment per release/environment; show history.
5. **Incidents:** create/list, linked to a release/service.
6. **Simple login + audit log + notifications + metrics dashboard** (minimal):
   email/password/JWT login; recent-action list; event list; counts of
   releases/approvals/deployments/incidents.
7. **GitHub/Slack integration:** stub/README note only unless extra time.

**Out of scope for the deadline:** organizations, RBAC/roles, multi-tenancy,
background jobs (Redis/BullMQ), Socket.IO real-time, live GitHub/Slack
integrations, TypeScript, tests, Docker, CI/CD, E2E, hosting/deployment.

**Preliminary endpoints (plain JS, under `/api/v1`):**

| Feature | Endpoints |
| --- | --- |
| Releases | `GET /releases`, `POST /releases`, `GET /releases/:id`, `PATCH /releases/:id`, `DELETE /releases/:id` |
| Services / Environments | `GET/POST /services`, `GET/POST /environments` |
| Approvals | `POST /approvals`, `POST /approvals/:id/decision`, `GET /releases/:id/approvals` (exact shape fixed when built) |
| Deployments | `POST /deployments`, `GET /deployments`, `GET /releases/:id/deployments` |
| Incidents | `GET /incidents`, `POST /incidents`, `PATCH /incidents/:id` |
| Simple login | `POST /auth/register`, `POST /auth/login`, `GET /auth/me` |
| Audit / Notifications / Metrics | `GET /audit-logs`, `GET /notifications`, `GET /metrics/summary` |

**Day-by-day (reassess at end of Day 2; cut from the tail if behind):**

| Day | Target | Visible result |
| --- | --- | --- |
| Day 1 | Scaffold React JS client; Express + Mongoose connection; Release model; `GET/POST /releases`; Releases list + add form wired with `fetch` | UI lists releases; add form → POST → new row appears; `curl` 200/201 |
| Day 2 | Services & environments; release detail + status update (`PATCH`); approvals (QA/prod approve/reject); 400 and 409 shown in UI | Release lifecycle visible in UI + Network tab |
| Day 3 | Deployments + history; incidents; minimal simple login / audit log / notifications / metrics dashboard | End-to-end demo of all core modules |
| Day 4 | Bug fixes, polish (loading/error/empty), README + demo script, honest "not built" list | Demoable Core Demo v1 |

### 7.3 Long-term plan (AFTER the deadline — do not start now)

The original milestone plan stays in `docs/DEVELOPMENT_PLAN.md`: Bridge Stage 3
(TypeScript conversion) → Orqestra M0 Git init → M1 server skeleton +
`/api/v1/health` + Vitest/Supertest → M2 MongoDB connection → M3 auth +
organizations (JWT, hashing, org membership) → M4 React TS client → M5–M13
(RBAC, services/environments, releases/approvals, deployments, incidents,
audit/notifications/metrics, Redis/BullMQ + Socket.IO, GitHub/Slack
integrations, Docker/CI/CD/E2E/deploy).

### 7.4 How a deadline feature is handled

For each feature, one feature at a time:

1. **Where we are:** one line naming the current feature and step.
2. **Why + flow:** why this feature/step is needed (without it vs with it) and
   the data flow (UI → HTTP → Express route → controller → Mongoose → MongoDB).
3. **You write/type the core piece first** (e.g. schema + `GET`/`POST` route),
   run it in VS Code, break it, fix it.
4. **AI supplies the remaining pieces** of that feature (deadline exception,
   ADR-012) with **line-by-line explanation**; the learner types/runs them and
   asks "how does this work inside?" whenever needed.
5. **Visible demo (required):** backend — exact `curl`/request, status code,
   JSON, server log, DB state before/after, and a failure case (`400`/`404`/
   `409`); UI — route, action, visible before → after, and what the Network
   tab shows. If one side does not exist yet, say so explicitly.
6. **One next action**, then stop and wait. Do not jump to the next feature.

**Rules that stay in force during deadline mode:** no warm-up scripts/drills
(if a drill is ever truly needed, it is optional and runs in an online
compiler, never in VS Code); main app code lives only in VS Code; explain every
new file/function; beginner-friendly names; never print or overwrite `.env`
secrets; ask before adding dependencies (what problem it solves, without vs
with); never say "it works" without a reproducible visible demo; never claim
mastery that wasn't demonstrated.

---

## 8. Current status and next step

- **Repo state:** `/Users/jaisurya/orqestra/` is **documentation only** — no
  Git repo, no dependencies, no code. The deadline app in
  `/Users/jaisurya/orqestra-bridge/` **does not exist yet** (first step is
  creating it).
- **Deadline (current):** working **Orqestra Core Demo (single-user)** in
  **3–4 days** (2026-12-28 onward); tests/CI/Docker/E2E/TypeScript/orgs/RBAC
  deferred (ADR-012). Plain JS React + Express + MongoDB/Mongoose.
- **My learning state (corrected 2026-12-28):** JS Day 5 (closures taught,
  prediction unanswered; `this`/call-apply-bind shown, unverified); verified
  L2 only `.map`, `.filter`, `.find`, `.some`, `filter().reduce()` chaining and
  functions-as-values. **Async JS not yet practised; React not built yet;
  Node/Express/MongoDB tutorials partly typed, partly watched (recognition
  only); TypeScript new.** Node v26.14.0 installed.
- **Working rules in force:** one feature at a time; **main work in VS Code
  only, no warm-ups/drills**; deadline fast-track lets AI supply the remaining
  code for ONE feature with line-by-line explanation after my attempt; every
  change needs a visible backend + UI demo (or explicitly note the missing
  side); never say "it works" without it.
- **Immediate next action (single step):** create
  `/Users/jaisurya/orqestra-bridge/`, scaffold the React JS client in `client/`
  with `npm create vite@latest client -- --template react`, run `npm install`
  and `npm run dev`, open the folder in VS Code, and report the printed URL and
  visible page (Vite + React logo page, `count is 0` → `count is 1`).
- **After that:** Feature 1 — Releases list UI + add form (hardcoded data
  first), then Feature 1 backend (`Release` model + `GET/POST /api/v1/releases`
  + MongoDB), then connect with `fetch`.
- **Open deadline decisions (decide when each feature starts, record in
  `docs/DECISIONS.md`):** exact `Release` fields (`name`/`title`, `version`,
  `service`, `environment`, `status`, `notes`), whether services/environments
  are collections or fixed lists, whether simple login fits before Day 4.
- **Long-term preview (not during deadline):** after the Core Demo, convert
  bridge files to TypeScript (Stage 3) and resume Orqestra M0 → M1 (`server/`
  in TS + Express + `/api/v1/health` + Vitest/Supertest) → M2–M13 in
  `docs/DEVELOPMENT_PLAN.md`.

---

## 9. Quick reference

- **Product tagline:** Orchestrate every engineering release.
- **Git identity:** Jai Surya `<jaisuriya2202@gmail.com>`
- **MERN learning repo:** `/Users/jaisurya/MERN` (`MEMORY.md`,
  `JS-RULES.md`, `dayN/dayN.md` — read-only source of truth for study
  progress)
- **Orqestra repo (docs only):** `/Users/jaisurya/orqestra` — GitHub:
  `https://github.com/Jaisurya22/orqestra` (public, `main`; repo-only auth as
  `Jaisurya22` via local credential helper, global `gh` active account remains
  `jaisurya-cobay`)
- **Deadline app (build here now):** `/Users/jaisurya/orqestra-bridge/`
  (`client/` React JS + Vite, `server/` Express JS + MongoDB/Mongoose)
- **Deadline scope:** Orqestra Core Demo (single-user, plain JS, 3–4 days):
  Releases → Services & environments → Approvals → Deployments → Incidents →
  simple login + audit/notifications/metrics minimal → GitHub/Slack stub.
  No tests/CI/Docker/E2E/TS/orgs/RBAC for now.
- **Canonical docs:** `AGENTS.md`, `AI_CONTEXT.md`, `docs/PROGRESS.md`,
  `docs/DEVELOPMENT_PLAN.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE.md`,
  `docs/API.md`, `docs/DECISIONS.md`, `docs/LEARNING_MAP.md`,
  `docs/LEARNING_NOTES.md`
- **Do not assume I know:** TypeScript, React, Node.js, Express, MongoDB,
  Mongoose, JWT, testing tools, Docker, Git workflows, closures/`this` mastery.
- **Always:** one feature/concept at a time, why before syntax, one next
  action, wait for my attempt, evidence-only progress, no secrets in code, no
  unapproved dependencies or architecture changes, and **show every change
  visibly in the backend and UI (or state which side does not exist yet)**.
  In deadline mode (ADR-012): AI may supply remaining code for one feature
  with line-by-line explanation after my attempt; no warm-ups/drills; main
  work in VS Code only.
