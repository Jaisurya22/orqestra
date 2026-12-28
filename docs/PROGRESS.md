# Progress — Orqestra

> **Single source of truth for where we are and what comes next.**
> Read this second (after `AI_CONTEXT.md`) at the start of every session, and
> update it at the end. Never claim progress without evidence.

- **Last updated:** 2026-12-28
- **Current phase:** **Deadline fast-track — 3–4 day Orqestra Core Demo (single-user, plain JS)**
- **Current position:** Documentation foundation (M0) done. Local Git repo
  initialized on `main`, and **GitHub repo connected under `Jaisurya22`**:
  `origin` = `https://Jaisurya22@github.com/Jaisurya22/orqestra.git` (public).
  Repo-only auth is configured locally so this repo pushes as `Jaisurya22`
  while the global active `gh` account stays `jaisurya-cobay` for work. The
  earlier wrong-account repo `jaisurya-cobay/orqestra` was deleted. No Orqestra
  code, no dependencies yet. Deadline app lives **outside** this repo in
  `/Users/jaisurya/orqestra-bridge/` (does not exist yet; ADR-012).
- **Deadline mode (2026-12-28):** learner needs a working Orqestra-style app
  in **3–4 days**; tests, CI/CD, Docker and E2E are deferred. Learner asked to
  do **all core features, one feature at a time**, with AI guiding/explaining
  and providing remaining code after the learner writes/breaks/fixes. Scope
  frozen as **Orqestra Core Demo (single-user)**: Releases → Services &
  environments → Approvals → Deployments → Incidents → simple Login / Audit
  log / Notifications / Metrics → GitHub/Slack best-effort. Organizations/
  RBAC/multi-tenancy deferred (see `docs/DECISIONS.md` ADR-012). Reassess at
  end of Day 2; tail features may be cut or simplified honestly.
- **Next action (single step):** Learner creates `/Users/jaisurya/orqestra-bridge/`
  and scaffolds the React JS client in `client/` with Vite, runs `npm run dev`,
  and reports the local URL and what the default page shows.
- **Learner preference added 2026-12-28:** main work = **build the real
  releases app in VS Code only**; concepts taught just-in-time inside app
  code. If a drill is truly required, it's optional and run in an online
  compiler/other editor, not VS Code.
- **Learner's confirmed position (2026-12-28, from direct answers):**
  - **React (plain JS):** has NOT built a React app yet — wants to learn by
    building, so React practice is part of Stage 1, not assumed knowledge.
  - **Node/Express/MongoDB tutorials:** typed some parts, watched others →
    recognition-heavy, not yet a verified skill; Stage 2 rebuilds this by
    writing a plain-JS API from scratch.
  - **TypeScript:** new — Stage 3 after plain JS.
  - **Bridge format chosen:** "mix of both" — generic drills for shaky JS
    topics (closures, `this`, hoisting, async) **+** an Orqestra-domain
    (releases) mini-project for React and backend practice.
- **Working rule added 2026-12-28:** every code change must be demonstrated
  visibly — backend (request, command, status/response, log/DB state, failure
  case) and UI (route, action, visible before → after, Network tab), or state
  explicitly which side does not exist yet. See `AGENTS.md` §9.
- **After the deadline:** finish the Core Demo, then TypeScript bridge
  (Stage 3) and Orqestra Task 1 (server skeleton with health endpoint) per
  `docs/DEVELOPMENT_PLAN.md` §8.

---

## 1. Current knowledge position (corrected 2026-12-28)

From `/Users/jaisurya/MERN/MEMORY.md` (last updated there 2026-12-08) **updated
by the learner's direct answers on 2026-12-28**:

- **JavaScript from MERN repo:** Day 5 (Deeper JS) notes.
  - **Pending check:** closure prediction (`next`, `next`, `other`, `next`).
  - **Taught, unverified:** lexical scope, closures, `this`, `call`/`apply`/`bind`.
  - **Verified L2:** functions-as-values, `.map()`, `.filter()`, `.find()`,
    `.some()`, `filter().reduce()` chaining.
  - **Unassessed:** most of Days 1–2, Day 3 remaining methods, Day 4
    (`paidOrderSummary` not attempted).
  - **Not yet practised:** async JS (event loop, promises, `async`/`await`,
    `fetch`) — the first Stage 1 focus.
- **React (plain JS):** learner says they have **not built** React yet and
  wants to learn by building → no verified React level yet.
- **Node.js / Express / MongoDB:** learner typed along with some tutorial
  parts and watched others → **recognition only**, no verified L2.
- **TypeScript:** not learned yet (Stage 3).
- **Not started:** DOM (Day 6), React/backend/DB/deployment in Orqestra.
- Full details: `docs/LEARNING_MAP.md`; learning journal:
  `docs/LEARNING_NOTES.md`.

---

## 2. Setup checklist (Milestone 0)

| Item | Status | Notes |
| --- | --- | --- |
| Folder structure (`client/`, `server/`, `docs/`, `scripts/`) | ✅ | Empty folders use `.gitkeep` |
| `README.md` | ✅ | Project overview, structure, doc index |
| `AGENTS.md` | ✅ | AI + mentoring rules, teaching methodology |
| `AI_CONTEXT.md` | ✅ | Product, stack, architecture, learning objectives, status |
| `CHATGPT_PROJECT_CONTEXT.md` | ✅ | Self-contained ChatGPT project context with why/without/with |
| `.gitignore` | ✅ | Node, env, build, OS, IDE, test outputs |
| `docs/ARCHITECTURE.md` | ✅ | Planned design (preliminary) |
| `docs/DATABASE.md` | ✅ | Planned collections (preliminary) |
| `docs/API.md` | ✅ | Planned endpoints (preliminary) |
| `docs/DEVELOPMENT_PLAN.md` | ✅ | Milestones + Task 1 spec |
| `docs/LEARNING_MAP.md` | ✅ | Topic-wise extraction of 30 day notes |
| `docs/LEARNING_NOTES.md` | ✅ | Learning baseline + journal |
| `docs/DECISIONS.md` | ✅ | ADRs + open decisions |
| Git repository initialized | ✅ | `main` branch, local repo in `/Users/jaisurya/orqestra` |
| GitHub remote connected | ✅ | `origin` → `Jaisurya22/orqestra` (public, `main`); repo-local credential helper uses `Jaisurya22` account. Wrong-account repo deleted. |
| First commit | ✅ | `5ba6cc8` — docs: initialize Orqestra documentation and deadline plan |
| Approve setup | ✅ | Bridge-first plan adopted 2026-12-28; deadline fast-track ADR-012 |

---

## 3. Milestone status

| # | Milestone | Status | Verified outcome |
| --- | --- | --- | --- |
| — | **Practice bridge Stage 1 — JS async + shaky topics + React JS build** | 🔄 **In progress** | First exercise not started yet |
| — | Practice bridge Stage 2 — plain-JS Node/Express + MongoDB CRUD | ⏳ Not started | — |
| — | Practice bridge Stage 3 — TypeScript bridge | ⏳ Not started | — |
| M0 | Documentation foundation | ✅ Done | Docs + structure only; plan revised 2026-12-28 |
| M1 | Repo bootstrap + server skeleton + first test | 🚧 Blocked — after bridge | — |
| M2 | Database foundation (Atlas + Mongoose connection) | 🚧 Blocked — after M1 | — |
| M3 | Auth + organizations backend (JWT) | 🚧 Blocked — after M1/M2 | — |
| M4 | React client foundation + auth screens | 🚧 Blocked — after bridge + M3 | — |
| M5 | Members & role-based permissions | ⏳ Not started | — |
| M6 | Services & environments | ⏳ Not started | — |
| M7 | Releases & approvals workflow | ⏳ Not started | — |
| M8 | Deployments & history | ⏳ Not started | — |
| M9 | Incidents | ⏳ Not started | — |
| M10 | Audit logs, notifications, metrics dashboard | ⏳ Not started | — |
| M11 | Redis + BullMQ jobs, Socket.IO real-time | ⏳ Not started | — |
| M12 | GitHub Actions + Slack integrations | ⏳ Not started | — |
| M13 | Docker, CI/CD, E2E tests, deployment | ⏳ Not started | — |

---

## 4. Feature status

| Feature | Status | Notes |
| --- | --- | --- |
| Authentication & organizations | Planned | M3 (API), M4 (UI) |
| Members & RBAC | Planned | M5 |
| Services & environments | Planned | M6 |
| Releases & approvals | Planned | M7 |
| Deployments | Planned | M8 |
| Incidents | Planned | M9 |
| Audit logs / notifications / metrics | Planned | M10 (async/live in M11) |
| GitHub Actions integration | Planned | M12 (later) |
| Slack integration | Planned | M12 (later) |
| Frontend, backend, database code | Not started | Nothing exists |

---

## 5. Environment / tooling status

| Item | Status |
| --- | --- |
| Node.js | Installed on machine (v26.14.0 recorded in MERN `MEMORY.md` on 2026-12-08) |
| Git repo in `/Users/jaisurya/orqestra` | On `main`; `origin` = `https://Jaisurya22@github.com/Jaisurya22/orqestra.git`; repo-local credential helper for `Jaisurya22` (global `gh` active account remains `jaisurya-cobay`) |
| npm dependencies | None installed |
| `client/package.json`, `server/package.json` | Do not exist |
| `client/src`, `server/src` | Do not exist |
| `.env` files | None |
| Docker / Redis | Not configured (deliberately deferred) |
| CI | Not configured |

---

## 6. Verified learning in Orqestra

| Concept / skill | Level | Evidence | Date |
| --- | --- | --- | --- |
| — | — | No Orqestra-specific concepts taught or verified yet | — |

See `docs/LEARNING_NOTES.md` for the carried-over MERN baseline (L2: `.map`,
`.filter`, `.find`, `.some`, chaining, functions-as-values).

---

## 7. Open decisions blocking future milestones

From `docs/DECISIONS.md` §"Open decisions" — none block Task 1. Decide each
before the milestone listed there:
token storage strategy (M3/M4), environment scoping (M6), role permission
matrix (M5), release/approval rules (M7/M8), validation approach (M3), test
database strategy (M2), hosting provider (M13).

---

## 8. Session log

### 2026-12-28 — M0 Documentation foundation

- **Taught:** no code concepts (setup session).
- **Learner did:** requested the setup; no code written.
- **Evidence:** created folder structure, root files, and docs listed in §2.
- **Level changes:** none.
- **Still shaky:** all MERN baseline shaky items (hoisting timing, closures
  check, `this`, arrow implicit return, independent coding).
- **Open questions:** confirm Day 5 material discrepancy noted in
  `docs/LEARNING_MAP.md`; Git identity to use for the first commit
  (`Jai Surya <jaisuriya2202@gmail.com>`).
- **Next action:** learner reviews and approves setup (or requests changes).

### 2026-12-28 — Working rule added: visible UI + backend demonstration

- **Requested by learner:** every code change must be visibly shown — how it
  works in the UI and in the backend.
- **Docs updated:** `AGENTS.md` §9 + §10 definition of done + live
  preference; `CHATGPT_PROJECT_CONTEXT.md`; `docs/DEVELOPMENT_PLAN.md`
  (task template, Task 1); `docs/LEARNING_NOTES.md`; `docs/DECISIONS.md`
  ADR-010; `README.md`; `AI_CONTEXT.md`.
- **No code or level changes.** Next action unchanged: review and approve
  setup.

### 2026-12-28 — Learner position corrected; Practice Bridge plan adopted

- **Learner answered the 3 diagnostic questions:**
  - React: "I want to start doing on building flow, I will practice it" →
    **not yet built**; learn by building in Stage 1.
  - Node/Express/MongoDB tutorials: **typed some parts, watched others** →
    recognition-heavy, not skill.
  - Bridge format: **mix of both** — generic drills for shaky JS topics +
    Orqestra-domain (releases) mini-project.
- **Decision:** keep Orqestra Task 1 on hold; follow Bridge Stages 1–3 in
  `docs/DEVELOPMENT_PLAN.md` §2 (ADR-011). Bridge code lives outside this repo
  (suggested `/Users/jaisurya/orqestra-bridge/`) until Stage 4.
- **Docs updated:** `docs/DEVELOPMENT_PLAN.md` (new §2 bridge plan, gates,
  renumbered sections), `docs/DECISIONS.md` (ADR-011), `docs/PROGRESS.md`
  (this entry + top state), `docs/LEARNING_NOTES.md`, `AI_CONTEXT.md`,
  `CHATGPT_PROJECT_CONTEXT.md`, `README.md`.
- **Taught:** no code concept yet (planning turn).
- **Evidence:** no code written; stage plan reflects learner's own answers.
- **Level changes:** none.
- **Still shaky:** async JS, closures prediction, `this`, hoisting timing,
  arrow implicit return, independent coding; React/Node/Express/MongoDB/TS
  unverified.
- **Next action (single step):** Stage 1 first exercise — run a tiny
  synchronous-vs-asynchronous (`setTimeout`) script and explain the output
  order.

### 2026-12-28 — Learner preference: build the real releases app, not toy drills

- **Learner said:** "no i will read the example like warmup but i want to code
  the real app" — warm-up snippets are read-only; main work should be the
  releases app itself.
- **Plan adjusted:** Stage 1 becomes project-driven — scaffold React JS
  `client/` → hardcoded releases list (props/`map`) → `useState` + controlled
  form → `useEffect` + `fetch` local `releases.json` (learn async
  just-in-time) → Router page. Tiny warm-up examples only as brief reading.
- **Docs updated:** `AGENTS.md` live preference; `docs/DEVELOPMENT_PLAN.md` §2;
  `docs/PROGRESS.md`; `docs/LEARNING_NOTES.md`; `AI_CONTEXT.md`;
  `CHATGPT_PROJECT_CONTEXT.md`.
- **Bridge location chosen:** `/Users/jaisurya/orqestra-bridge/` with
  `client/` (React JS) and later `server/` (Express JS).
- **Taught:** no code concept this turn (plan adjustment only).
- **Level changes:** none (no code written yet).
- **Next action (single step):** scaffold React JS client with Vite in
  `/Users/jaisurya/orqestra-bridge/client/`, run it and report what shows.

### 2026-12-28 — Asked about building with ChatGPT

- **Learner asked:** "can i start building from chatgpt" — wants to know if
  ChatGPT can be used to build the real app.
- **Answer/guardrails given:** yes, as a pair — but learner types/runs every
  line, asks for one small piece at a time (≤15 lines, one concept), tries
  first then asks for help, and brings code/errors here for review. No
  "build the whole app" prompts. Use `CHATGPT_PROJECT_CONTEXT.md` as context.
- **No code, no level changes.**
- **Follow-up same day:** learner clarified — "i want to learn by building app
  in vscode i dont want to run the warmup and all". **No warm-up scripts or
  separate drills at all**; concepts are taught just-in-time inside the app.
  `AGENTS.md` preference, `docs/DEVELOPMENT_PLAN.md` and `docs/LEARNING_NOTES.md`
  updated.
- **Next action unchanged:** scaffold React JS client with Vite in
  `/Users/jaisurya/orqestra-bridge/client/`, open the folder in VS Code, run it
  and report what shows.

### 2026-12-28 — GitHub repo connected

- **Checked:** `/Users/jaisurya/orqestra` had no Git repo; `gh` authenticated
  as `jaisurya-cobay`; no `orqestra` repo existed on GitHub.
- **Done:** `git init -b main`; local identity `Jai Surya
  <jaisuriya2202@gmail.com>`; committed all docs (`5ba6cc8`); created public
  repo `jaisurya-cobay/orqestra`; pushed `main` and set `origin`.
- **Evidence:** `git remote -v` → `https://github.com/jaisurya-cobay/orqestra.git`;
  `gh repo create ... --push` succeeded.
- **CORRECTION (same day):** learner said the wrong account was used ("not
  this account i mean"). `origin` remote removed locally. Remote repo
  `jaisurya-cobay/orqestra` still exists — deletion needs `delete_repo` scope
  or manual GitHub settings; then re-authenticate `gh` as `Jaisurya22` and
  recreate/push `orqestra`.
- **Docs updated:** `docs/PROGRESS.md`, `AI_CONTEXT.md`, `README.md`.
- **Level changes:** none. **Next action unchanged:** scaffold the React JS
  client and report the running page.

### 2026-12-28 — GitHub connected under correct account `Jaisurya22` (repo-only auth)

- **Learner did:** deleted wrong-account repo `jaisurya-cobay/orqestra`; added
  `Jaisurya22` as a second `gh` account (both stored in keyring).
- **Repo created:** `https://github.com/Jaisurya22/orqestra` (public, `main`),
  docs pushed (`5ba6cc8`, `316646c`, `347bffc`).
- **Repo-only auth:** remote URL includes username `Jaisurya22@github.com` and
  repo-local `credential.https://github.com.helper` runs
  `gh auth token -u Jaisurya22` — so this repo pushes as `Jaisurya22` while
  global active `gh` account is switched back to `jaisurya-cobay` for work.
- **Verified:** `git fetch origin` and `git push --dry-run` succeed while
  `gh auth status` shows active = `jaisurya-cobay`.
- **Next action unchanged:** scaffold the React JS client and report page.

---

## 9. Update rules

- Update `Last updated`, Current position, and **one** Next action at the top.
- Move a task to ✅ only when its acceptance criteria are verified, the
  learner can explain the code, and the **visible demo (backend + UI, or the
  explicitly noted missing side)** was observed.
- Every completed task's session log entry must record the visible demo that
  was run: backend request/command/expected output (+ log/DB, failure case)
  and UI route/action/visible result (+ Network tab).
- Record level changes only in `docs/LEARNING_NOTES.md` with evidence.
- One next action only — not a list.
- Never mark planned features as implemented.
