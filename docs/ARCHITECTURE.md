# Architecture — Orqestra (Preliminary)

> **Status: PRELIMINARY — PLANNED, NOT IMPLEMENTED.**
> Nothing in this document exists in code yet. It records the intended design
> so each future task has a map. Update this file (and `DECISIONS.md`) when a
> design is actually built or changed. Never describe planned behavior as
> implemented.

- **Last updated:** 2026-12-28
- **Related:** `docs/DECISIONS.md`, `docs/DATABASE.md`, `docs/API.md`,
  `docs/DEVELOPMENT_PLAN.md`

---

## 1. Guiding principles

1. **Modular monolith.** One backend codebase, one deployable API process,
   organized into feature modules with clear boundaries. No microservices.
2. **Boring and readable.** Beginner-friendly code, straightforward layers,
   no unnecessary abstractions.
3. **Organization-scoped by default.** Every business record belongs to an
   organization, and every request is checked against the caller's membership
   and role.
4. **Add infrastructure only when needed.** Redis/BullMQ, Socket.IO, Docker
   and CI/CD arrive at their planned milestones — not upfront.
5. **API-first contract.** React consumes a documented REST API; later
   integrations (GitHub, Slack) and Socket.IO reuse the same domain rules.
6. **Explainable.** Every file and function should be explainable by the
   learner before it is committed.

---

## 2. System context (planned)

```text
+---------------------------+        HTTPS / JSON         +---------------------------+
|  React SPA (Vite + TS)    |  ----------------------->   |  Express API (Node + TS)  |
|  Browser                  |  <-----------------------   |  Modular monolith         |
+---------------------------+     REST /api/v1           +-------------+-------------+
                                                                        |
                                              +-------------------------+------------------------+
                                              |                                                  |
                                              v                                                  v
                                     +------------------+                            +----------------------+
                                     | MongoDB (Atlas)  |                            | Later (M11+):        |
                                     | via Mongoose     |                            | Redis + BullMQ worker|
                                     +------------------+                            | Socket.IO server     |
                                                                                     +----------------------+
                                                                                     Later (M12):
                                                                                     GitHub Actions webhooks,
                                                                                     Slack API
```

Planned runtime pieces:

| Piece | Runs where | Introduced |
| --- | --- | --- |
| React SPA | Browser | M4 |
| Express API | Single Node.js process | M1 |
| MongoDB | Atlas (managed) | M2 |
| Background worker (BullMQ) | Separate Node process | M11 |
| Socket.IO server | Attached to API HTTP server | M11 |
| Integrations | API webhooks/outbound HTTP | M12 |

---

## 3. Planned request lifecycle

Example: `PATCH /api/v1/organizations/:orgId/releases/:releaseId`

1. **React** sends an HTTP request with JSON body and (later) `Authorization:
   Bearer <token>`.
2. **Express middleware chain** runs in order:
   - request logger / JSON body parser
   - auth middleware (verifies JWT, attaches `req.user`)
   - organization membership loader (loads membership for `:orgId`, attaches
     role)
   - route-specific validation
3. **Router** matches method + path and calls the controller.
4. **Controller** translates HTTP → service call and formats the response.
   No business rules here.
5. **Service** enforces business rules and permissions, validates state
   transitions, and calls models.
6. **Mongoose model** validates and reads/writes MongoDB documents.
7. **Service/controller** returns a JSON response with an appropriate status
   code.
8. **Errors** thrown anywhere are passed to the central error-handling
   middleware, which returns the standard error envelope.
9. **Audit/notification hooks** record important actions (asynchronous job
   later) without blocking the response.

> Exact middleware names and folder files will be created only when the
> related milestone starts.

---

## 4. Planned backend module map

| Module | Responsibility | Preliminary entities | Depends on | Milestone |
| --- | --- | --- | --- | --- |
| `auth` | Register, login, current user, password hashing, JWT issuing/verification | User | organizations/members (for signup context) | M3 |
| `organizations` | Create/list/view/update organizations; organization setup | Organization, Membership | auth | M3 |
| `members` | List members, invite/add by email, change roles, remove (permission checks) | Membership | auth, organizations | M5 |
| `services` | CRUD services per organization | Service | organizations, members | M6 |
| `environments` | CRUD environments per organization | Environment | organizations, members | M6 |
| `releases` | Release CRUD, version uniqueness, status transitions | Release | services, environments, members | M7 |
| `approvals` | Request approvals, record approve/reject decisions, enforce requirements | Approval | releases, members | M7 |
| `deployments` | Record deployments, status transitions, history, rollback marker | Deployment | releases, environments, approvals | M8 |
| `incidents` | Incident CRUD, timeline updates, links to service/release/deployment | Incident | deployments, services | M9 |
| `audit-logs` | Append-only log of important actions; read API for admins | AuditLog | all modules (as event producers) | M10 |
| `notifications` | Create per-user notifications from events; list; mark read | Notification | all modules (event producers) | M10 |
| `metrics` | Read-only aggregates for dashboard | none (aggregates existing data) | releases, deployments, incidents | M10 |
| `integrations` | GitHub Actions webhook/status sync; Slack notifications | Integration config (TBD) | deployments, notifications | M12 |

Shared code (planned, minimal):

- `config/` — environment loading and validation (`PORT`, `MONGO_URI`,
  `JWT_SECRET` later, etc.)
- `middleware/` — auth, org membership, validation, error handler, logging
- `shared/` (only if needed) — small reusable helpers, e.g. `AppError`,
  pagination helper. No generic repository layer.

---

## 5. Planned folder layout (NOT created yet)

The top-level folders `client/`, `server/`, `docs/`, `scripts/` already exist.
Everything below `server/src` and `client/src` is **planned for later
milestones** — do not create it until the related task begins.

```text
server/
├── package.json
├── tsconfig.json
├── .env.example
├── src/
│   ├── config/
│   ├── middleware/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.routes.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   └── user.model.ts        # placed when the User model is built
│   │   ├── organizations/
│   │   ├── members/
│   │   ├── services/
│   │   ├── environments/
│   │   ├── releases/
│   │   ├── approvals/
│   │   ├── deployments/
│   │   ├── incidents/
│   │   ├── audit-logs/
│   │   ├── notifications/
│   │   ├── metrics/
│   │   └── integrations/
│   ├── app.ts            # creates the Express app (middleware, routes)
│   └── server.ts         # loads config, connects DB, starts listener
└── tests/                # API/integration tests (Vitest + Supertest)

client/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── pages/
    ├── components/
    ├── features/         # feature-specific API calls, components, hooks
    ├── lib/              # small shared helpers (API client, formatting)
    └── styles/
```

Rules for module organization:

- One feature area = one backend module folder.
- Inside a module: routes, controller, service, model, validation — but only
  files the module actually needs. Do not create empty skeleton files.
- Cross-module calls go from **service to service** (e.g. deployment service
  asks approvals service whether approvals are complete), not controller to
  another module's controller.
- Never import another module's Mongoose model directly when a service
  function can answer the question — unless it is read-only lookup that is
  clearly simpler. Keep boundaries understandable.

---

## 6. Multi-tenancy and authorization (planned)

### 6.1 Data isolation

- Organization-owned documents carry `organizationId` (ObjectId ref to
  `Organization`).
- Every org-scoped request goes through `:orgId` in the URL and must prove the
  caller is a member.
- Every query in a service includes `organizationId` (or is reached from a
  document already scoped to it).
- Cross-organization references are rejected (e.g. a release cannot reference
  a service from another organization).

### 6.2 Authentication (planned, M3)

- Passwords hashed with bcrypt (never stored or logged in plain text).
- Login returns a JWT containing user id (and later maybe active org id).
- Auth middleware verifies signature/expiry and loads the current user.
- **Open decision:** token storage on the client (memory vs httpOnly cookie)
  and whether refresh tokens are needed. Must be decided and recorded before
  implementing M4.

### 6.3 Roles & permissions (preliminary)

Preliminary roles: `owner`, `admin`, `release_manager`, `developer`,
`viewer`. The exact permission matrix is an open decision to finalize before
M5. Illustrative rules only:

| Action | owner | admin | release_manager | developer | viewer |
| --- | --- | --- | --- | --- | --- |
| Manage organization settings | ✅ | ✅ | ❌ | ❌ | ❌ |
| Manage members & roles | ✅ | ✅ | ❌ | ❌ | ❌ |
| Manage services/environments | ✅ | ✅ | ✅ | ❌ | ❌ |
| Create/edit releases | ✅ | ✅ | ✅ | ✅ | ❌ |
| Approve QA / production | ✅ | ✅ | ✅ (if configured) | ❌ | ❌ |
| Record deployments | ✅ | ✅ | ✅ | ✅ | ❌ |
| Create incidents | ✅ | ✅ | ✅ | ✅ | ❌ |
| View dashboard & history | ✅ | ✅ | ✅ | ✅ | ✅ |

> This table is a placeholder for discussion — do not implement it without
> confirming the final matrix in `DECISIONS.md`.

---

## 7. Planned workflow state machines (preliminary)

### Release

```text
draft ──submit──▶ in_review ──all required approvals──▶ approved ──deploy/mark──▶ released
  │                   │
  └────cancel─────────┴────cancel────▶ cancelled
```

- `version` must be unique per service.
- Final rules for when a release becomes `approved`/`released` vs. tracking
  that per environment are **open** and decided before M7.

### Approval

```text
pending ──approve──▶ approved
   └─────reject───▶ rejected
```

- One approval row per release + environment + approval type (`qa`,
  `production`). A rejected approval blocks progression until resolved
  (details TBD at M7).

### Deployment

```text
queued ──▶ in_progress ──▶ succeeded
               │
               ├──▶ failed
               └──▶ rolled_back (after a later rollback action)
```

- Production deployment requires required production approval(s) — exact
  rule confirmed at M8.

### Incident

```text
open ──▶ investigating ──▶ identified ──▶ monitoring ──▶ resolved
  └──────────────────────────────────────────────────────▶ (cancel? TBD)
```

- Incident updates are appended to an embedded timeline (always viewed with
  the incident).

---

## 8. Cross-cutting concerns (planned)

| Concern | Approach (planned) | Introduced |
| --- | --- | --- |
| Validation | Validate body/params/query at the boundary (manual helpers first; a library only with approval) | M1+ |
| Error handling | Central error middleware; consistent error envelope; no stack traces leaked in production | M1 |
| Logging | Simple request/error logging; structured logs later if needed | M1 |
| Audit logging | Service-level helper called for important actions; append-only storage | M10 |
| Notifications | Service creates notification records; async delivery added later | M10–M11 |
| Background jobs | BullMQ queues for notifications/reminders/retries | M11 |
| Real-time | Socket.IO rooms per organization; events after successful transactions | M11 |
| Integrations | Webhook endpoints with signature verification (GitHub), outbound Slack messages | M12 |
| Testing | Vitest unit tests for services/helpers; Supertest for API; Playwright for key UI flows | M1+ |
| Config/secrets | `.env` locally (gitignored), `.env.example` committed with key names only | M1 |

---

## 9. Frontend architecture (planned, M4+)

- Vite + React + TypeScript single-page app.
- React Router for pages: auth pages, dashboard, releases, deployments,
  incidents, members, settings.
- A small API client module wrapping `fetch` with base URL from env
  (`VITE_API_URL`), auth header injection, and consistent error handling.
- Auth state in a React context (token/user); protected route wrapper.
- Each feature gets a folder under `client/src/features/<feature>/` with its
  API functions, components, and hooks.
- UI states handled explicitly: loading, error, empty, success.
- No global state library yet; server data refetching only when needed.
  Introduce anything more only with a real demonstrated need.

---

## 10. Deployment view (planned)

| Component | Local development | Production (later) |
| --- | --- | --- |
| Client | Vite dev server | Static build hosted on a static host (TBD) |
| API | `npm run dev` (tsx/ts-node — TBD) | Node process on a host (TBD) |
| Database | MongoDB Atlas free tier | MongoDB Atlas (prod cluster) |
| Redis / worker | Docker Compose (M11) | Managed Redis + worker process (TBD) |
| CI/CD | — | GitHub Actions (typecheck, tests, build, later deploy) |
| Containers | Docker Compose (M13) | Docker images where supported |

Hosting providers, domain, and deployment steps are **not decided yet** —
record them in `DECISIONS.md` when chosen.

---

## 11. Non-goals (v1)

- Microservices, Kubernetes, service mesh
- Event sourcing, CQRS, complex DDD patterns
- GraphQL
- Multi-region/offline support
- Micro-frontends
- Mobile apps, billing, custom CI runners
- Advanced analytics/AI

---

## 12. Open architecture questions

Record answers in `docs/DECISIONS.md` before implementing the relevant
milestone.

1. JWT storage: in-memory + refresh? httpOnly cookie? Token expiry length?
2. Do environments belong to the organization or to each service?
3. Final role names and permission matrix.
4. Release version rules (free-form semver? validation?) and uniqueness scope.
5. Approval rules: one approver or multiple; can the requester approve?
6. When is a release "approved" vs "released" — per environment or overall?
7. Validation approach: handwritten validators vs a validation library.
8. Test database strategy (in-memory MongoDB vs separate test cluster).
9. Hosting provider for client and API.
10. Notification channels order (in-app, email, Slack) for the first release.
