# API Specification — Orqestra (Preliminary)

> **Status: PRELIMINARY — NO ENDPOINTS EXIST IN CODE.**
> This document lists the planned REST API. Paths, payloads, status codes and
> rules will change as each feature is built. Update this document together
> with the implementation; do not remove "preliminary" for a route until the
> route exists and is tested.

- **Last updated:** 2026-12-28
- **Base URL (planned):** `/api/v1`
- **Content type:** `application/json`
- **Related:** `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/DECISIONS.md`

---

## 1. Conventions (planned)

### Authentication (from M3)

- Public routes: `POST /auth/register`, `POST /auth/login`, `GET /health`.
- All other routes require `Authorization: Bearer <token>` (JWT).
- Organization-scoped routes use `/organizations/:orgId/...`; the server
  verifies the caller has a membership in `:orgId` and performs role checks.
- A resource belonging to another organization returns `404` (not `403`, to
  avoid leaking that it exists). A member lacking permission returns `403`.

### Response shape (preliminary)

Single resource:

```json
{ "data": { "id": "...", "name": "..." } }
```

List:

```json
{
  "data": [ ... ],
  "pagination": { "page": 1, "limit": 20, "total": 42, "totalPages": 3 }
}
```

Errors:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human readable message",
    "details": [ { "field": "version", "message": "Version is required" } ]
  }
}
```

> Exact envelope finalized with the first real endpoint (M3) and recorded in
> `DECISIONS.md`. `id` in responses is the string form of `_id`
> (`toJSON` transform).

### Status codes (planned usage)

| Code | When |
| --- | --- |
| 200 OK | Successful read/update |
| 201 Created | Resource created |
| 204 No Content | Successful delete with no body |
| 400 Bad Request | Malformed/invalid input (validation) |
| 401 Unauthorized | Missing/invalid/expired token |
| 403 Forbidden | Authenticated but not allowed by role |
| 404 Not Found | Resource missing or not in the caller's organization |
| 409 Conflict | Duplicate unique value (email, slug, version, membership) or invalid state transition |
| 500 Internal Server Error | Unexpected server error (details logged server-side only) |

### Pagination, filtering, sorting (planned)

- Query params: `?page=1&limit=20` (limit capped), `?sort=-createdAt`,
  filters per resource (e.g. `?status=in_review&serviceId=...`).
- List endpoints return `pagination` metadata.

### General rules

- Validate all input; never trust the client for `organizationId`,
  `createdBy`, `actorId`, statuses that the server controls, etc.
- Server sets `organizationId` from `:orgId`, `createdBy`/`actorId` from the
  token.
- Timestamps (`createdAt`, `updatedAt`, `decidedAt`, etc.) are server-managed.
- Dates in JSON are ISO-8601 strings.

---

## 2. Health

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/health` | Public | Liveness check for dev/deploy. Returns `{ "status": "ok", "service": "orqestra-api" }` (exact body finalized in M1). |

---

## 3. Auth (planned — M3)

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/api/v1/auth/register` | Public | Create user (name, email, password) and return token + user |
| POST | `/api/v1/auth/login` | Public | Verify email/password, return token + user |
| GET | `/api/v1/auth/me` | Bearer | Return the logged-in user |

Preliminary payloads:

```jsonc
// POST /auth/register
{ "name": "Jai", "email": "jai@example.com", "password": "min 8 chars" }
// 201
{ "data": { "token": "<jwt>", "user": { "id": "...", "name": "Jai", "email": "jai@example.com" } } }

// POST /auth/login
{ "email": "jai@example.com", "password": "..." }
// 200 -> same shape as register
```

Rules: email unique; password hashed; never return `passwordHash`; invalid
credentials return `401` with a generic message (don't reveal whether the
email exists). Password/token policy details decided at M3.

---

## 4. Organizations (planned — M3)

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/api/v1/organizations` | Bearer | Create organization; creator becomes `owner` member |
| GET | `/api/v1/organizations` | Bearer | List organizations the caller is a member of |
| GET | `/api/v1/organizations/:orgId` | Member | View organization details |
| PATCH | `/api/v1/organizations/:orgId` | owner/admin | Update name/slug |

Creating: body `{ "name": "Acme", "slug": "acme" }` (slug generated from name
if omitted — decide at M3). Duplicate slug → `409`.

---

## 5. Members (planned — M5)

All routes are organization-scoped and require membership; mutations require
`owner`/`admin`.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/members` | List members with user summary + role |
| POST | `/api/v1/organizations/:orgId/members` | Add an existing user by email with a role (exact invite flow decided at M5) |
| PATCH | `/api/v1/organizations/:orgId/members/:membershipId` | Change role |
| DELETE | `/api/v1/organizations/:orgId/members/:membershipId` | Remove member (cannot remove last owner) |

---

## 6. Services (planned — M6)

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/services` | Member | List services |
| POST | `/api/v1/organizations/:orgId/services` | owner/admin/release_manager | Create service |
| GET | `/api/v1/organizations/:orgId/services/:serviceId` | Member | View service |
| PATCH | `/api/v1/organizations/:orgId/services/:serviceId` | owner/admin/release_manager | Update name/description/repositoryUrl |
| DELETE | `/api/v1/organizations/:orgId/services/:serviceId` | owner/admin | Delete service (rule for releases referencing it decided at M6) |

---

## 7. Environments (planned — M6)

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/environments` | Member | List environments ordered by `order` |
| POST | `/api/v1/organizations/:orgId/environments` | owner/admin/release_manager | Create environment |
| PATCH | `/api/v1/organizations/:orgId/environments/:environmentId` | owner/admin/release_manager | Update name/slug/order |
| DELETE | `/api/v1/organizations/:orgId/environments/:environmentId` | owner/admin | Delete environment (blocked if referenced? decide at M6) |

---

## 8. Releases (planned — M7)

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/releases` | Member | List/filter releases (`serviceId`, `status`, pagination) |
| POST | `/api/v1/organizations/:orgId/releases` | developer+ | Create release (serviceId, version, title?, notes?) |
| GET | `/api/v1/organizations/:orgId/releases/:releaseId` | Member | View release with approvals/deployments summary |
| PATCH | `/api/v1/organizations/:orgId/releases/:releaseId` | developer+ (owner of draft or role rule TBD) | Update title/notes |
| POST | `/api/v1/organizations/:orgId/releases/:releaseId/submit` | developer+ | Submit draft for review (`draft → in_review`) |
| POST | `/api/v1/organizations/:orgId/releases/:releaseId/cancel` | creator/admin | Cancel release |

Version uniqueness is per service → `409` on duplicate.

---

## 9. Approvals (planned — M7)

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/releases/:releaseId/approvals` | Member | List approvals for a release |
| POST | `/api/v1/organizations/:orgId/releases/:releaseId/approvals` | developer+ | Request an approval (`environmentId`, `type`: `qa` \| `production`) |
| POST | `/api/v1/organizations/:orgId/approvals/:approvalId/decision` | Approver role | Approve or reject: `{ "decision": "approve" \| "reject", "note": "..." }` |

Rules (preliminary): only `pending` approvals can be decided; requester
cannot approve own request (decide at M7); every decision writes an audit log
and triggers a notification.

---

## 10. Deployments (planned — M8)

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/deployments` | Member | List/filter (`releaseId`, `environmentId`, `status`) with pagination |
| POST | `/api/v1/organizations/:orgId/deployments` | developer+ | Create deployment record for release + environment (production requires approvals) |
| GET | `/api/v1/organizations/:orgId/deployments/:deploymentId` | Member | View deployment details |
| POST | `/api/v1/organizations/:orgId/deployments/:deploymentId/status` | developer+ | Move status: `queued → in_progress → succeeded \| failed`, or `rolled_back` (exact transition rules at M8) |

---

## 11. Incidents (planned — M9)

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/incidents` | Member | List/filter (`status`, `severity`, `serviceId`) with pagination |
| POST | `/api/v1/organizations/:orgId/incidents` | developer+ | Open an incident (title, description?, severity, optional links) |
| GET | `/api/v1/organizations/:orgId/incidents/:incidentId` | Member | View incident with embedded updates |
| PATCH | `/api/v1/organizations/:orgId/incidents/:incidentId` | developer+ | Update title/description/severity/status/assignee/resolve |
| POST | `/api/v1/organizations/:orgId/incidents/:incidentId/updates` | developer+ | Append a timeline note `{ "body": "..." }` |

---

## 12. Audit logs (planned — M10)

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/audit-logs` | owner/admin | Read-only paginated list; filters `actorId`, `action`, `entityType`, `entityId`, date range |

No create/update/delete endpoints — logs are written by the server only.

---

## 13. Notifications (planned — M10)

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/me/notifications` | Bearer | List the caller's notifications (filter `unread=true`, pagination) |
| PATCH | `/api/v1/me/notifications/:notificationId/read` | Owner | Mark one as read (`readAt` set) |
| POST | `/api/v1/me/notifications/read-all` | Bearer | Mark all as read |

---

## 14. Metrics (planned — M10)

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/metrics/overview?from=&to=` | Member | Dashboard totals: releases created/shipped, deployment success rate, average approval wait time, open incidents, recent activity |

Exact metric definitions are decided at M10 and documented here.

---

## 15. Integrations (planned — M12, later)

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/v1/organizations/:orgId/integrations` | owner/admin | View integration status (GitHub, Slack) |
| POST | `/api/v1/organizations/:orgId/integrations/slack` | owner/admin | Save Slack webhook/config (payload TBD) |
| POST | `/api/v1/integrations/github/webhook` | Webhook signature | Receive GitHub Actions/workflow events and update deployment records (design TBD) |

Details for both integrations are intentionally left open until M12.

---

## 16. Endpoint count and status

| Module | Planned endpoints | Implemented | Tested |
| --- | --- | --- | --- |
| Health | 1 | 0 | 0 |
| Auth | 3 | 0 | 0 |
| Organizations | 4 | 0 | 0 |
| Members | 4 | 0 | 0 |
| Services | 5 | 0 | 0 |
| Environments | 4 | 0 | 0 |
| Releases | 6 | 0 | 0 |
| Approvals | 3 | 0 | 0 |
| Deployments | 4 | 0 | 0 |
| Incidents | 5 | 0 | 0 |
| Audit logs | 1 | 0 | 0 |
| Notifications | 3 | 0 | 0 |
| Metrics | 1 | 0 | 0 |
| Integrations | 3 | 0 | 0 |

**Nothing is implemented yet.** Keep this table updated as routes are added.

---

## 17. Open API questions

1. Final success envelope: `{ data }` wrapper vs raw object.
2. Whether requests use `:orgId` in the path or an active-organization
   header (path is the current plan).
3. Token storage on the client and refresh-token strategy.
4. Add-member flow: direct add of existing user vs email invitation flow.
5. Validation error format and validation approach.
6. Exact approval permission rules per role.
7. Pagination defaults and maximum limit.
8. Rate limiting / security middleware (later, if needed).
