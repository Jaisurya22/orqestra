# Decisions — Orqestra (ADR Log)

> Lightweight Architecture Decision Records. Every meaningful technical or
> process decision gets a short entry — especially anything that changes
> architecture, adds a dependency, or resolves an "open decision".
>
> **Rule:** never silently change architecture. Propose it, get the learner's
> approval, then add/supersede an entry here and update the affected docs.
>
> **Statuses:** `Proposed` (under discussion) · `Accepted` (decision made;
> implementation may still be pending) · `Superseded by ADR-XXX`.

- **Last updated:** 2026-12-28

---

## Accepted decisions

### ADR-001 — Modular monolith architecture

- **Date:** 2026-12-28
- **Status:** Accepted (planning)
- **Context:** Orqestra has distinct business areas (auth, organizations,
  services, releases, approvals, deployments, incidents, audit, notifications,
  metrics, integrations). It is a first professional project for a learner.
- **Decision:** Build one backend deployable organized into feature modules,
  with layers routes → controller → service → model. No microservices.
- **Why:** One process to run, debug and deploy; simple mental model; clear
  module boundaries; easy to understand for a beginner. Microservices would
  add network calls, queues, distributed consistency and many deployments
  before the product has any users.
- **Consequences:** Modules must respect boundaries (service-to-service calls);
  shared code kept minimal; if a module later needs extraction, its boundary
  already exists.
- **Alternatives considered:** Microservices (rejected: complexity); single
  unstructured codebase (rejected: tangled dependencies).

### ADR-002 — TypeScript on client and server

- **Date:** 2026-12-28
- **Status:** Accepted
- **Context:** Many related data shapes (releases, approvals, deployments,
  incidents) cross between client and server.
- **Decision:** Use TypeScript for all server and client code from the first
  line.
- **Why:** Catch errors before running, make data contracts explicit, improve
  editor support.
- **Consequences:** Learner needs to learn TypeScript basics first; keep types
  simple (basic types, interfaces, function signatures); no advanced generics.
- **Alternatives considered:** Plain JavaScript (rejected: runtime-only error
  detection, weaker tooling for a growing app).

### ADR-003 — MongoDB + Mongoose for persistence

- **Date:** 2026-12-28
- **Status:** Accepted
- **Context:** Early-stage product with evolving document-shaped data; part of
  the MERN learning path.
- **Decision:** Use MongoDB Atlas with Mongoose models and validation.
- **Why:** JSON-like documents fit API payloads and early schema evolution;
  Mongoose centralizes schema rules, validation, defaults and timestamps;
  Atlas is quick to start.
- **Consequences:** Must design organization scoping, references/populate and
  indexes carefully; no relational joins; learner studies MongoDB/Mongoose
  (Days 20–23) before M2.
- **Alternatives considered:** PostgreSQL/MySQL (valid, but adds SQL +
  migrations while learning the rest of the stack; not chosen for v1).

### ADR-004 — REST API under `/api/v1`

- **Date:** 2026-12-28
- **Status:** Accepted (planning; exact response envelope open)
- **Decision:** Expose resource-oriented REST endpoints under `/api/v1`,
  documented in `docs/API.md` (preliminary).
- **Why:** Predictable contract for the React client and future integrations;
  easy to test with Supertest/curl; matches the MERN curriculum (Days 15–17).
- **Consequences:** Conventions for success/error envelopes must be finalized
  with the first endpoint (see Open Decisions).
- **Alternatives considered:** GraphQL (rejected: extra concepts not needed
  now); ad-hoc RPC routes (rejected: inconsistent).

### ADR-005 — JWT authentication introduced at the auth milestone

- **Date:** 2026-12-28
- **Status:** Accepted (high-level; token storage is still open)
- **Decision:** Use password hashing + signed JWT access tokens for
  authentication when the auth feature begins (M3), not earlier.
- **Why:** Works cleanly with a separate SPA client and API, no server-side
  session store needed initially, and reusable for later Socket.IO auth.
- **Consequences:** Must decide token storage (memory vs httpOnly cookie) and
  expiry/refresh strategy before implementing M4; short expiry recommended;
  logout is client-side token removal unless a denylist is added later.
- **Alternatives considered:** Server sessions + cookies (valid; more setup
  now); no auth (not acceptable for multi-tenant data).

### ADR-006 — Defer Redis/BullMQ, Socket.IO, Docker and CI until needed

- **Date:** 2026-12-28
- **Status:** Accepted
- **Decision:** Add Redis + BullMQ and Socket.IO in M11; add Docker in M13
  (unless earlier need arises); add GitHub Actions CI once code + tests are
  pushed.
- **Why:** Keep early learning focused on application fundamentals; every
  extra service adds concepts and failure modes. Each tool is introduced when
  a concrete need exists (background work, live updates, reproducible
  environments, automated checks).
- **Consequences:** Early milestones rely on local Node + Atlas; designs must
  not assume jobs/live updates exist before M11.

### ADR-007 — Testing approach

- **Date:** 2026-12-28
- **Status:** Accepted (planning)
- **Decision:** Use Vitest for unit tests and Supertest for API tests from the
  first backend code (Task 2); add Playwright for end-to-end browser tests once
  the first real UI flow exists (M4).
- **Why:** Fast feedback, regressions caught early, tests document business
  rules; fits TypeScript/Vite ecosystem.
- **Consequences:** Each backend task includes tests where practical; E2E kept
  to critical flows to avoid slow brittle suites.

### ADR-008 — Learning-first, mentor-led workflow

- **Date:** 2026-12-28
- **Status:** Accepted
- **Decision:** All work follows `AGENTS.md`: why before syntax, one concept
  and one next action at a time, learner writes code, small AI-generated
  snippets only, evidence-based L1/L2/L3 levels, mandatory updates to
  `PROGRESS.md` and `LEARNING_NOTES.md`.
- **Why:** The learner's main gap is converting understanding into independent
  problem-solving; past over-reliance on AI-generated code hurt confidence.
- **Consequences:** Progress is slower than copying generated code, but every
  completed feature is understood and explainable. Docs must never claim
  unverified progress.

### ADR-009 — Initial task is documentation only

- **Date:** 2026-12-28
- **Status:** Accepted (completed)
- **Decision:** For the initial setup, create only the folder structure and
  documentation. Do not build frontend/backend, install dependencies, create
  models, implement auth, or add Docker/Redis config.
- **Consequences:** Next tasks start from a clean, documented baseline.

### ADR-010 — Every code change must be demonstrated visibly (backend + UI)

- **Date:** 2026-12-28
- **Status:** Accepted
- **Context:** The learner's biggest gap is converting understanding into
  independent problem-solving, and he gets frustrated when he cannot see
  measurable progress. He explicitly asked to see how each code change works
  in the UI and in the backend, not just read a description.
- **Decision:** After every implementation step, the AI must give a
  reproducible visible demo in the required format (`AGENTS.md` §9):
  - **Backend:** changed files/route, exact request + command, expected status
    code and JSON response, relevant server log, DB state before/after when
    data changes, and a failure case.
  - **UI:** route/page, exact action, visible before → after (text, list row,
    badge, loading/error/empty state), and what the Network tab shows.
  - State explicitly when one side does not exist yet (e.g. backend-only
    before M4). Never say "it works" without a reproducible demo.
- **Why:** Seeing the result builds accurate mental models of the full
  request flow (UI → API → controller → service → DB → response → UI),
  verifies progress concretely, and motivates continued learning.
- **Consequences:** Task completion criteria (`AGENTS.md` §10) include the
  observed demo; `docs/PROGRESS.md` session logs record the demo that was
  run; work is sliced into small vertical steps so every step has something
  visible.
- **Alternatives considered:** Explaining changes only in prose (rejected:
  no visible proof, weaker mental model); showing only final features
  (rejected: too large, hides how pieces connect).

### ADR-011 — Practice bridge before Orqestra code (Stages 1–3)

- **Date:** 2026-12-28
- **Status:** Superseded by ADR-013 (learner chose to build the production app
  directly; bridge/practice-app approach dropped)
- **Context:** On 2026-12-28 the learner's real position was corrected:
  React has not been built yet (wants to learn by building), Node/Express/
  MongoDB tutorials were partly typed and partly watched (recognition-heavy),
  TypeScript is new, and JS async is not yet practised. Starting Orqestra
  Task 1 (Node + TS + Express + Git + tests) would stack several unfamiliar
  things at once and break the "one unfamiliar thing at a time" rule.
- **Decision:** Pause Orqestra coding and run a staged practice bridge first:
  - **Stage 1:** JS async essentials + shaky-topic drills (closures, `this`,
    hoisting) + a small React JS practice build in the releases domain.
  - **Stage 2:** plain-JS Node/Express + MongoDB/Mongoose mini CRUD API
    (`GET/POST/PATCH/DELETE /releases`), including `400` and `409` cases.
  - **Stage 3:** minimal TypeScript bridge (basic types, interfaces, function
    signatures, `strict`, `tsconfig`, reading TS errors; no advanced generics),
    exercised by converting 2–3 Stage 2 files.
  - **Stage 4:** Orqestra Git init → Task 1 → Task 2 → M2/M3/M4 → first
    vertical slice (create release in UI → POST → MongoDB → list in UI).
  - Bridge format = **mix of both** (learner's choice): generic drills for
    shaky JS + Orqestra-domain (releases) mini-project.
- **Why:** Build real, debuggable skill in plain JavaScript first; each stage
  has one main unfamiliar tool; the releases mini-project uses the same domain
  as Orqestra so practice transfers.
- **Consequences:** Orqestra repo stays documentation-only until Stage 4;
  bridge code lives outside this repo until then (suggested
  `/Users/jaisurya/orqestra-bridge/`). `docs/DEVELOPMENT_PLAN.md` §2 is the
  authoritative stage plan; M1–M4 in §7 are blocked until Stages 1–3 are
  complete. Orqestra itself still uses TypeScript from the first line
  (ADR-002 unchanged — the bridge just teaches it in Stage 3 before Orqestra
  starts).
- **Alternatives considered:** Start Orqestra Task 1 immediately and learn
  just-in-time (rejected: TS + Node + Express + Git + tests simultaneously);
  generic-only exercises (rejected by learner: less motivating, less
  transfer); full tutorial re-watch first (rejected: passive, already watched).

### ADR-012 — 3–4 day deadline fast-track: Orqestra Core Demo (single-user)

- **Date:** 2026-12-28
- **Status:** Superseded by ADR-013 (feature order/deadline kept, but built
  directly in the production repo with the production TypeScript stack)
- **Context:** Learner needs a working Orqestra-style app within 3–4 days.
  Tests, CI/CD, Docker and E2E are explicitly deferred. Learner asked to build
  all core features, one feature at a time, with AI supplying the remaining
  code plus line-by-line explanations, while the learner writes, runs, breaks
  and fixes parts.
- **Decision:** Timebox the next 3–4 days to a **single-user Orqestra Core
  Demo** in `/Users/jaisurya/orqestra-bridge/` (React JS + Express JS +
  MongoDB/Mongoose), feature order:
  1. Releases (list/create/detail/status/delete)
  2. Services & environments (used by releases)
  3. Approvals (QA/production approve/reject recorded)
  4. Deployments (record deployment + history)
  5. Incidents (create/list, linked to release/service)
  6. Simple login + audit log + notifications + metrics dashboard (minimal)
  7. GitHub/Slack integration best-effort (stub or skip if out of time)
  - Deferred: organizations, RBAC/multi-tenancy, tests, Docker, CI/CD, E2E,
    TypeScript (bridge Stage 3 after deadline).
- **Why:** Gives a visible, end-to-end demo within the deadline without
  pretending the full production architecture is finished.
- **Consequences:** Snippets may be larger than normal (learner explicitly
  requested remaining code), but each feature is still built one at a time and
  explained. Reassess at end of Day 2; anything unfinished is listed honestly
  in README/`docs/PROGRESS.md`. Not production-ready; no security hardening.
- **Alternatives considered:** Releases-only scope (learner wants more
  features); full Orqestra M1–M13 (not feasible in 3–4 days); AI-generates-
  everything with no instruction (rejected: learner could not explain/debug).

### ADR-013 — Build the production Orqestra app directly (no bridge)

- **Date:** 2026-12-28
- **Status:** Accepted
- **Context:** Learner previously agreed to build a plain-JS practice/Core Demo
  in `/Users/jaisurya/orqestra-bridge/` first. He then made clear: "i want to
  develop the production app i said" — he wants the real Orqestra codebase in
  `/Users/jaisurya/orqestra`, not a separate practice app.
- **Decision:** Drop the bridge folder and plain-JS prototype. Build directly
  in the production repo `/Users/jaisurya/orqestra` using the fixed stack:
  - `client/`: React + **TypeScript** + Vite
  - `server/`: Node + **TypeScript** + Express
  - MongoDB + Mongoose
  Start with M1 Task 1 (server skeleton: `package.json`, `tsconfig.json`,
  `.env.example`, `src/app.ts` with `GET /api/v1/health`, `src/server.ts`).
  Then follow the deadline feature order (Releases → Services & environments
  → Approvals → Deployments → Incidents → login/audit/notifications/metrics)
  inside the production structure, learning TypeScript/React/Express/Mongo
  just-in-time.
- **Why:** This is what the learner explicitly wants; one real codebase, no
  throwaway code to redo. Keeps the modular-monolith architecture and
  TypeScript-from-first-line rule (ADR-002).
- **Consequences:** We must teach TypeScript basics just-in-time from the first
  server file (one concept at a time); no bridge app is created. Deadline
  3–4 days still applies to a **working production-structured core slice**;
  tests/CI/CD/Docker/E2E remain deferred per learner, and not every Orqestra
  feature will be production-complete in 3–4 days — anything unfinished is
  listed honestly. `docs/DEVELOPMENT_PLAN.md` and `CHATGPT_PROJECT_CONTEXT.md`
  updated to reflect production-direct work.
- **Alternatives considered:** Plain-JS bridge first (learner rejected);
  generate full production app with AI in one go (rejected: learner could not
  explain/debug; violates learning rules).

---

## Open decisions (not decided yet)

These are intentionally unresolved. Decide each **before** the named
milestone, with a short discussion, then convert it into an Accepted ADR and
update the affected docs.

| # | Question | Needed before | Notes / options |
| --- | --- | --- | --- |
| O-1 | Success response envelope: `{ data: ... }` wrapper vs raw resource; list `pagination` shape | M1 (first real endpoint) | `docs/API.md` drafts a wrapper |
| O-2 | JWT storage on client: in-memory vs `localStorage` vs httpOnly cookie; refresh tokens? | M3/M4 | Security vs simplicity trade-off; learner must understand XSS/CSRF basics |
| O-3 | Environment ownership: organization-wide vs per-service | M6 | `docs/DATABASE.md` currently drafts org-wide |
| O-4 | Final role names and permission matrix | M5 | Placeholder matrix in `docs/ARCHITECTURE.md` §6.3 |
| O-5 | Validation approach: handwritten helpers vs a validation library (e.g. zod) | M3 | Library only with approval + why/without/with explanation |
| O-6 | Release version format rules (free string vs semver pattern) and title required? | M7 | Unique per service either way |
| O-7 | Approval rules: single vs multiple approvers; can requester approve own request? | M7 | Affects approval model & workflow |
| O-8 | When is a release `approved`/`released` — overall or per environment? | M7 | Current state machine is preliminary |
| O-9 | Test database strategy: in-memory MongoDB vs separate test Atlas database | M2 | Needed for connection tests onward |
| O-10 | Dev TypeScript runner choice (`tsx` vs `ts-node` etc.) and build setup | M1 | Explain why before installing; record result |
| O-11 | How env vars are loaded (Node built-in `--env-file` vs `dotenv`) | M1 | Prefer fewer dependencies |
| O-12 | Hosting providers for client/API (and Redis later) | M13 | Record when chosen |
| O-13 | Incident severity scale (`sev1–sev4` vs `low–critical`) and final statuses | M9 | Update `DATABASE.md` |
| O-14 | GitHub/Slack integration auth approach (webhook secret, tokens, Slack app vs webhook) | M12 | Keep first version simple |

---

## Template for new decisions

```md
### ADR-XXX — <short title>

- **Date:** YYYY-MM-DD
- **Status:** Proposed | Accepted | Superseded by ADR-YYY
- **Context:** <what situation forced a decision>
- **Decision:** <what we decided>
- **Why:** <reasoning, including why/without/with if relevant>
- **Consequences:** <trade-offs, follow-up work, docs to update>
- **Alternatives considered:** <options and why not>
```
