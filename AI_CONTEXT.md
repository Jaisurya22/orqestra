# AI_CONTEXT.md — Orqestra

> **Last updated:** 2026-12-28
> **Status:** Documentation only. Nothing is implemented yet.
> Read this file before making any change. See `AGENTS.md` for how to teach and
> work in this repo, and `docs/PROGRESS.md` for the current next action.

---

## 1. Product purpose

**Orqestra** is a **Release Management and Engineering Operations Platform**.

**Tagline:** _Orchestrate every engineering release._

Software teams ship changes constantly — new versions of services go through
QA, staging and production. Orqestra is the place where a team can:

- plan what is going into a release,
- collect the approvals required before production,
- record every deployment and its result,
- investigate incidents linked to those deployments,
- and keep a trustworthy audit trail of who did what and when.

It is a **SaaS product**: multiple organizations (customers) use the same
application, and each organization's data is isolated from every other
organization's data.

---

## 2. Problems being solved

| Pain today | How Orqestra helps (planned) |
| --- | --- |
| Release plans live in scattered docs, chat threads and spreadsheets. | One release record per service/version with status and full history. |
| Production approvals happen verbally or in chat with no record. | Explicit QA and production approval steps, with approver, decision, note and time. |
| Nobody is sure which version is live in QA, staging or production. | Deployment records per release and environment, with status tracking. |
| During an incident, people cannot quickly tell what was deployed recently. | Incidents can be linked to the deployment, release and service involved. |
| There is no reliable history of who changed what. | Append-only audit logs of important actions, scoped to the organization. |
| Engineering managers lack a simple view of release health. | A metrics dashboard built from release, deployment and incident data. |
| Notifications about approvals/failures are missed. | In-app notifications (later email/Slack) triggered by workflow events. |

---

## 3. Target users

- **Release managers / engineering managers** — plan releases, track readiness,
  see blockers and metrics.
- **Developers** — create releases, see what is deployed where, respond to
  failed deployments and incidents.
- **QA engineers** — review and approve releases for QA/staging progression.
- **DevOps / SRE engineers** — operate deployments, investigate incidents,
  care about auditability.
- **Organization owners/admins** — manage members, roles, services and
  environments.

Preliminary roles (to be finalized before the auth/members milestone):
`owner`, `admin`, `release_manager`, `developer`, `viewer`.

---

## 4. Core features

All features below are **planned — none are implemented**.
Milestone references point to `docs/DEVELOPMENT_PLAN.md`.

| # | Feature | What it will do | Status | Planned milestone |
| --- | --- | --- | --- | --- |
| 1 | User authentication and organizations | Register, log in, create/join an organization; all data belongs to an organization | Planned | M3, M4 |
| 2 | Organization members and role-based permissions | Manage members and roles; enforce who can do what | Planned | M5 |
| 3 | Service and environment management | Define services and environments (e.g. QA, staging, production) | Planned | M6 |
| 4 | Release planning and version tracking | Create releases with versions, notes, status and target environment | Planned | M7 |
| 5 | QA approval and production approval workflows | Request and record approvals/rejections before deployment | Planned | M7 |
| 6 | Deployment history and status tracking | Record deployments, their status transitions and history | Planned | M8 |
| 7 | Incident management and investigation | Track incidents, severity, status, updates, linked deployments | Planned | M9 |
| 8 | Audit logs | Append-only record of important actions in an organization | Planned | M10 |
| 9 | Notifications | Inform users about approvals, deployments and incidents | Planned | M10 (jobs/real-time M11) |
| 10 | Engineering metrics dashboard | Overview of release/deployment/incident health | Planned | M10 |
| 11 | GitHub Actions integration | Connect real CI/CD workflow runs to deployment records | Planned | M12 (later) |
| 12 | Slack integration | Send Orqestra notifications to Slack | Planned | M12 (later) |

Detailed feature rationale ("why / without this / with this") is in
`CHATGPT_PROJECT_CONTEXT.md`.

### Out of scope for the initial product

No billing/payments, no mobile app, no source-code hosting, no full CI runner,
no microservices, no AI/analytics features. These are not planned unless the
learner explicitly decides otherwise and records it in `docs/DECISIONS.md`.

---

## 5. Technology stack

| Layer | Technology | Introduced | Status |
| --- | --- | --- | --- |
| Frontend | React + TypeScript + Vite | Client milestone (M4) | Not started |
| Backend | Node.js + TypeScript + Express.js | Server milestone (M1) | Not started |
| Database | MongoDB + Mongoose | Database milestone (M2) | Not started |
| Authentication | JWT | Auth milestone (M3) | Not started |
| Background jobs | Redis + BullMQ | Reliability milestone (M11) | Not started |
| Real-time updates | Socket.IO | Reliability milestone (M11) | Not started |
| Unit/integration tests | Vitest (+ Supertest for API) | From first backend code | Not started |
| End-to-end tests | Playwright | Once UI flows exist | Not started |
| Containers | Docker + Docker Compose | Hardening milestone (M13) | Not started |
| CI/CD | GitHub Actions | Once tests + remote repo exist | Not started |

**Architecture:** Modular monolith (one backend deployable, organized by
feature modules). **No microservices.**

Why each technology is used, what happens without it, and what happens with
it is explained in `CHATGPT_PROJECT_CONTEXT.md`.

---

## 6. Architecture decisions (summary)

Full records and open decisions are in `docs/DECISIONS.md`.

1. **Modular monolith** — one codebase and deployable, separated into clear
   feature modules (auth, organizations, services, releases, approvals,
   deployments, incidents, audit logs, notifications, metrics, integrations).
2. **TypeScript on both sides from the first line of code** — explicit data
   shapes, compile-time error catching, better editor support.
3. **MongoDB + Mongoose** — document database with schema/validation at the
   model layer; fits evolving early product data and JSON-shaped API payloads.
4. **REST API under `/api/v1`** — predictable resources, standard HTTP
   methods and status codes, easy to test.
5. **JWT authentication**, introduced only when the auth feature starts.
6. **Deferred infrastructure** — Redis/BullMQ, Socket.IO, Docker and GitHub
   Actions are added only when a real need appears.
7. **Learning-first workflow** — explain before coding, one small task at a
   time, evidence-based mastery, learner writes the code, AI mentors/reviews.
8. **Organization-scoped data** — every organization-owned document carries
   an `organizationId`; membership + role checks guard every request.

Planned architecture details: `docs/ARCHITECTURE.md`.
Preliminary data model: `docs/DATABASE.md`.
Preliminary API: `docs/API.md`.

---

## 7. Learning objectives

By building Orqestra, the learner should be able to:

1. Explain how a request travels from a React page → HTTP → Express
   middleware → controller → service → Mongoose model → MongoDB → response.
2. Write TypeScript for both frontend and backend without advanced type
   gymnastics.
3. Build REST endpoints with validation, proper status codes and error
   handling.
4. Model relational data in MongoDB (references, populate, indexes, unique
   constraints) and explain embed-vs-reference choices.
5. Implement secure authentication (password hashing, JWT issuing and
   verification, protected routes) and role-based authorization.
6. Enforce multi-tenant data isolation by organization.
7. Build React interfaces with state, forms, routing, loading/error/empty
   states and API integration.
8. Test code at the unit, API and end-to-end level.
9. Investigate bugs systematically and read logs/errors.
10. Package and ship an application with Docker and CI later in the project,
    and explain the whole system in an interview setting.
11. **See and explain every change end to end:** each code change is
    demonstrated visibly — backend request/response/log/DB and UI
    route/action/visible result — so the UI → API → service → DB → UI flow is
    observed, not imagined (see `AGENTS.md` §9).

**Current learning position (from `/Users/jaisurya/MERN/MEMORY.md` +
learner self-report 2026-12-28):** JavaScript Day 5 — lexical scope/closures
taught, prediction not yet answered; `this` and call/apply/bind shown but
unverified. Only a few array methods (`map`, `filter`, `find`, `some`,
`filter().reduce()` chaining) are verified at L2. **Async JS not yet
practised; React not yet built; Node/Express/MongoDB tutorials partly typed
and partly watched (recognition only); TypeScript new.** Per ADR-013 the
learner chose to build the **production app directly** in `/Users/jaisurya/orqestra`
with the fixed TypeScript stack (no bridge/practice app); TypeScript, React,
Express and Mongoose are taught just-in-time in real files. See
`docs/LEARNING_MAP.md` and `docs/LEARNING_NOTES.md`.

---

## 8. Current implementation status

**Implemented:** nothing in code.

**Created (documentation/setup only):**

- Folder structure: `client/`, `server/`, `docs/`, `scripts/`
- Root files: `.gitignore`, `README.md`, `AGENTS.md`, `AI_CONTEXT.md`,
  `CHATGPT_PROJECT_CONTEXT.md`
- Docs: `ARCHITECTURE.md`, `DATABASE.md`, `API.md`, `DEVELOPMENT_PLAN.md`,
  `LEARNING_NOTES.md`, `LEARNING_MAP.md`, `PROGRESS.md`, `DECISIONS.md`

**Git / GitHub:** local repository on `main`; remote `origin` =
`https://Jaisurya22@github.com/Jaisurya22/orqestra.git` (public). This repo
uses **repo-local credentials** (remote username `Jaisurya22` + local
credential helper calling `gh auth token -u Jaisurya22`), so pushes use
`Jaisurya22` while global `gh` active account stays `jaisurya-cobay`. The
wrong-account repo `jaisurya-cobay/orqestra` was deleted.

**Deliberately not done yet:**

- No `package.json`, no dependencies installed (in this repo).
- No React app, no Express server, no TypeScript config here yet.
- No database connection, no Mongoose models, no schemas in code.
- No authentication, no API endpoints.
- No Docker, no Redis, no BullMQ, no Socket.IO, no CI configuration.

**Current position:** Documentation foundation complete and GitHub connected.
**Production build directly in `/Users/jaisurya/orqestra` (2026-12-28,
ADR-013):** current task is **M1 Task 1 — server skeleton** (`server/`,
Node + TypeScript + Express, `GET /api/v1/health`). Deadline: a working
production-structured core slice in 3–4 days; tests/CI/Docker/E2E/orgs/RBAC
deferred by the learner.

**Next action:** in `/Users/jaisurya/orqestra/server`, create `package.json`
and install `express` plus dev deps `typescript`, `tsx`, `@types/express`,
`@types/node`; report the output.

---

## 9. Source-of-truth files

| Question | File |
| --- | --- |
| What is the product? | `AI_CONTEXT.md` (this file) |
| What are the teaching and collaboration rules? | `AGENTS.md` |
| Where are we and what is next? | `docs/PROGRESS.md` |
| What are we building next and how? | `docs/DEVELOPMENT_PLAN.md` |
| What did the learner already study? | `docs/LEARNING_MAP.md`, `docs/LEARNING_NOTES.md`, `/Users/jaisurya/MERN/MEMORY.md` |
| What was decided and why? | `docs/DECISIONS.md` |
| How is the system designed? | `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/API.md` |
| Self-contained ChatGPT project context | `CHATGPT_PROJECT_CONTEXT.md` |
