# Database Design — Orqestra (Preliminary)

> **Status: PRELIMINARY — NO MODELS OR SCHEMAS EXIST IN CODE.**
> This is a planning document only. Collections, fields, relationships, indexes
> and state values will change as features are built. When a model is actually
> implemented, update this file to match the code and remove "preliminary" for
> that collection. Do not create models from this document without an approved
> milestone task.

- **Last updated:** 2026-12-28
- **Database:** MongoDB (Atlas) with Mongoose
- **Related:** `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `docs/API.md`

---

## 1. Conventions (planned)

- Primary keys: default MongoDB `ObjectId` (`_id`).
- Every Mongoose schema uses `{ timestamps: true }` → `createdAt`,
  `updatedAt` (except append-only collections that only need `createdAt`).
- **Organization scoping:** every organization-owned collection has
  `organizationId` (`ObjectId`, ref `Organization`). All queries filter by it.
- Reference fields end with `Id` (or plural arrays `...Ids`) and store
  `ObjectId`s with a Mongoose `ref`.
- User-facing enums are lowercase strings validated by Mongoose `enum`.
- Unique constraints are enforced in MongoDB via indexes (and a clear 409 API
  response on duplicate key), not only by pre-checks (which can race).
- Soft deletes are **not** planned for v1. Deletion behavior is decided per
  collection when implemented.
- Secrets are never stored in the database in plain text (only password
  hashes, tokens if ever needed).

---

## 2. Preliminary entity overview

```text
Organization 1 ──── * Membership * ──── 1 User
Organization 1 ──── * Service
Organization 1 ──── * Environment
Service      1 ──── * Release
Release      1 ──── * Approval      * ──── 1 Environment
Release      1 ──── * Deployment    * ──── 1 Environment
Deployment   1 ──── * Incident        (optional links: Service, Release)
Organization 1 ──── * AuditLog
User         1 ──── * Notification
```

- A **User** can belong to many organizations through **Membership**.
- A **Membership** connects one User + one Organization + one role.
- A **Release** belongs to one Service; **Approvals** and **Deployments**
  reference a Release and an Environment.
- **Incidents** belong to an Organization and may reference a Service,
  Release and/or Deployment.
- **AuditLogs** and **Notifications** belong to an Organization; notifications
  are addressed to one User.

---

## 3. Preliminary collections

### 3.1 `users`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `name` | String | required, trimmed |
| `email` | String | required, unique, lowercase, trimmed |
| `passwordHash` | String | required; never returned by API queries by default (`select: false`) |
| `createdAt`, `updatedAt` | Date | timestamps |

Indexes: unique on `email`.
Notes: password hashing (bcrypt) introduced in M3. Never store plain passwords.

### 3.2 `organizations`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `name` | String | required, trimmed |
| `slug` | String | required, unique, lowercase (URL-friendly) |
| `createdBy` | ObjectId → `User` | required |
| `createdAt`, `updatedAt` | Date | timestamps |

Indexes: unique on `slug`.
Notes: creating an organization also creates an `owner` membership for the
creator (M3).

### 3.3 `memberships`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `organizationId` | ObjectId → `Organization` | required |
| `userId` | ObjectId → `User` | required |
| `role` | String enum | `owner`, `admin`, `release_manager`, `developer`, `viewer` (preliminary) |
| `createdAt`, `updatedAt` | Date | timestamps |

Indexes: unique compound `{ organizationId, userId }`; index `{ userId }`
(for "my organizations" lookups).
Notes: the last `owner` of an organization must not be removable/demoted
(business rule enforced in the service layer, M5).

### 3.4 `services`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `organizationId` | ObjectId → `Organization` | required |
| `name` | String | required, trimmed |
| `description` | String | optional, max length |
| `repositoryUrl` | String | optional (for later GitHub integration) |
| `createdBy` | ObjectId → `User` | required |
| `createdAt`, `updatedAt` | Date | timestamps |

Indexes: unique compound `{ organizationId, name }`.

### 3.5 `environments`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `organizationId` | ObjectId → `Organization` | required |
| `name` | String | required (e.g. "QA", "Staging", "Production") |
| `slug` | String | required, lowercase (e.g. `qa`, `staging`, `production`) |
| `order` | Number | required (pipeline display order) |
| `createdAt`, `updatedAt` | Date | timestamps |

Indexes: unique compound `{ organizationId, slug }`.

> **Open decision:** environments are modeled as organization-wide here. The
> alternative is per-service environments. Decide before M6 and record in
> `DECISIONS.md`.

### 3.6 `releases`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `organizationId` | ObjectId → `Organization` | required |
| `serviceId` | ObjectId → `Service` | required |
| `version` | String | required, trimmed (format rules TBD) |
| `title` | String | optional or required — decide at M7 |
| `notes` | String | optional (what changed in this release) |
| `status` | String enum | `draft`, `in_review`, `approved`, `released`, `cancelled` (preliminary) |
| `createdBy` | ObjectId → `User` | required |
| `createdAt`, `updatedAt` | Date | timestamps |

Indexes: unique compound `{ serviceId, version }`; index
`{ organizationId, status }`.
Notes: release status rules (overall vs per environment) are open — see
`ARCHITECTURE.md` §12.

### 3.7 `approvals`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `organizationId` | ObjectId → `Organization` | required |
| `releaseId` | ObjectId → `Release` | required |
| `environmentId` | ObjectId → `Environment` | required |
| `type` | String enum | `qa`, `production` |
| `status` | String enum | `pending`, `approved`, `rejected` |
| `requestedBy` | ObjectId → `User` | required |
| `decidedBy` | ObjectId → `User` | optional until decided |
| `decisionNote` | String | optional |
| `decidedAt` | Date | optional |
| `createdAt`, `updatedAt` | Date | timestamps |

Indexes: compound `{ releaseId, environmentId, type }`; index
`{ organizationId, status }`.
Notes: whether one or multiple approvers are required per type is an open
decision (M7). Prevent duplicate pending/approved rows for the same
release + environment + type (service rule + index strategy decided at M7).

### 3.8 `deployments`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `organizationId` | ObjectId → `Organization` | required |
| `releaseId` | ObjectId → `Release` | required |
| `environmentId` | ObjectId → `Environment` | required |
| `status` | String enum | `queued`, `in_progress`, `succeeded`, `failed`, `rolled_back` |
| `deployedBy` | ObjectId → `User` | required |
| `commitSha` | String | optional (useful for later GitHub integration) |
| `notes` | String | optional |
| `startedAt` | Date | optional |
| `finishedAt` | Date | optional |
| `createdAt`, `updatedAt` | Date | timestamps |

Indexes: `{ organizationId, createdAt }`; `{ releaseId }`; index
`{ environmentId, createdAt }`.
Notes: on success, other deployments for the same service/environment may be
marked superseded in the UI view (no separate enum required unless decided).

### 3.9 `incidents`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `organizationId` | ObjectId → `Organization` | required |
| `title` | String | required |
| `description` | String | optional |
| `severity` | String enum | `sev1`, `sev2`, `sev3`, `sev4` or `low`–`critical` (decide at M9) |
| `status` | String enum | `open`, `investigating`, `identified`, `monitoring`, `resolved` |
| `serviceId` | ObjectId → `Service` | optional |
| `releaseId` | ObjectId → `Release` | optional |
| `deploymentId` | ObjectId → `Deployment` | optional |
| `openedBy` | ObjectId → `User` | required |
| `assigneeId` | ObjectId → `User` | optional |
| `updates` | Array of embedded update objects | optional |
| `startedAt` | Date | required (default now or user-provided) |
| `resolvedAt` | Date | optional |
| `createdAt`, `updatedAt` | Date | timestamps |

Embedded `updates[]` item:

| Field | Type |
| --- | --- |
| `body` | String, required |
| `authorId` | ObjectId → `User`, required |
| `createdAt` | Date, default now |

Indexes: `{ organizationId, status }`; `{ organizationId, createdAt }`;
`{ deploymentId }`.
Notes: updates are embedded because they are always read with the incident
and the list is bounded in practice.

### 3.10 `audit_logs`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `organizationId` | ObjectId → `Organization` | required |
| `actorId` | ObjectId → `User` | required |
| `action` | String | required, e.g. `release.created`, `approval.approved`, `deployment.succeeded`, `member.role_changed` |
| `entityType` | String | e.g. `Release`, `Approval`, `Deployment`, `Incident`, `Membership` |
| `entityId` | ObjectId | required |
| `metadata` | Mixed/Object | small safe details (e.g. old/new role, version) — never secrets |
| `createdAt` | Date | default now |

Indexes: `{ organizationId, createdAt }`; `{ entityType, entityId }`;
`{ actorId, createdAt }`.
Notes: **append-only** — no update/delete API; writes happen in service
layer alongside the action (not via user-supplied fields).

### 3.11 `notifications`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | auto |
| `organizationId` | ObjectId → `Organization` | required |
| `userId` | ObjectId → `User` | required (recipient) |
| `type` | String | e.g. `approval.requested`, `approval.decided`, `deployment.finished`, `incident.opened` |
| `title` | String | required |
| `body` | String | optional |
| `entityType` | String | optional |
| `entityId` | ObjectId | optional |
| `readAt` | Date | optional (null/undefined = unread) |
| `createdAt` | Date | default now |

Indexes: `{ userId, readAt, createdAt }`; `{ organizationId, createdAt }`.
Notes: created in M10; async delivery/real-time push added in M11.

---

## 4. Embedding vs referencing (guidance for this project)

| Use references when | Use embedding when |
| --- | --- |
| Data is its own entity with its own operations (Service, Release, Deployment). | Data always appears with its parent and has no lifecycle of its own (incident timeline updates). |
| Many parents could point to it (User in many memberships). | The nested list is small and bounded. |

Avoid duplicating organization-scoped data across collections unless there is
a clear performance reason; always verify organization consistency in the
service layer.

---

## 5. Planned indexes summary

| Collection | Index | Purpose |
| --- | --- | --- |
| users | `{ email: 1 }` unique | fast login lookup, prevent duplicates |
| organizations | `{ slug: 1 }` unique | URL lookup, prevent duplicates |
| memberships | `{ organizationId: 1, userId: 1 }` unique | one membership per user per org |
| memberships | `{ userId: 1 }` | list a user's organizations |
| services | `{ organizationId: 1, name: 1 }` unique | unique service names per org |
| environments | `{ organizationId: 1, slug: 1 }` unique | unique env slugs per org |
| releases | `{ serviceId: 1, version: 1 }` unique | no duplicate version per service |
| releases | `{ organizationId: 1, status: 1 }` | list/filter releases |
| approvals | `{ releaseId: 1, environmentId: 1, type: 1 }` | find approval state for a release/env/type |
| approvals | `{ organizationId: 1, status: 1 }` | pending approvals views |
| deployments | `{ organizationId: 1, createdAt: -1 }` | recent deployment history |
| deployments | `{ releaseId: 1 }` | deployment history per release |
| incidents | `{ organizationId: 1, status: 1 }` | open incidents views |
| incidents | `{ deploymentId: 1 }` | find incident by deployment |
| audit_logs | `{ organizationId: 1, createdAt: -1 }` | recent audit timeline |
| audit_logs | `{ entityType: 1, entityId: 1 }` | history of one entity |
| notifications | `{ userId: 1, readAt: 1, createdAt: -1 }` | unread/list notifications |

> Indexes are added when the corresponding model and query patterns are built,
> not all at once.

---

## 6. Data that is deliberately NOT modeled yet

- Sessions / refresh tokens (JWT approach TBD at M3; no token collection yet).
- Organization invitations (simple add-by-email in M5; invitation model only
  if we decide we need pending invitations).
- Slack/GitHub integration config storage (M12 — shape decided then).
- Metrics storage (computed on read from existing collections first, M10).
- Soft-delete/archive fields.
- Attachments/files.

---

## 7. Open questions

1. Environment ownership: organization-wide (current draft) or per service?
2. Release title: required or optional? Version format constraints?
3. Approval requirement rules (per type / environment / service) and whether
   the requester can approve.
4. Incident severity scale names and whether a cancelled/resolved distinction
   is needed.
5. Are notifications retained forever or pruned later? (not important for v1)
6. Validation library vs manual schema validation helpers (decide at M3).
7. Test database strategy: in-memory MongoDB vs separate test cluster.

When any of these is decided, record the decision in `docs/DECISIONS.md` and
update this file.
