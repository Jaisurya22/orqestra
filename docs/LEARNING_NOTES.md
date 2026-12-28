# Learning Notes — Orqestra

> **What this file is:** the learning journal for concepts learned **while
> building Orqestra** — written in the learner's own words, with evidence.
> The canonical source for 30-day MERN study progress remains
> `/Users/jaisurya/MERN/MEMORY.md` and `JS-RULES.md`; this file mirrors the
> baseline and records project-specific learning.
>
> **How to update:** at the end of every session, append what was taught, what
> was attempted, what failed, what is still shaky, and the single next step.
> Levels are **evidence only** (see `AGENTS.md` §6).

- **Last updated:** 2026-12-28
- **Related:** `AGENTS.md`, `docs/PROGRESS.md`, `docs/LEARNING_MAP.md`

---

## 1. Learning baseline (from the MERN repo)

Snapshot of `/Users/jaisurya/MERN/MEMORY.md` (last updated there 2026-12-08;
synced 2026-12-28).

| Day | Topic | Status |
| --- | --- | --- |
| 1 | JavaScript basics | Material + exercises exist; **unassessed** |
| 2 | Functions | Material exists; **unassessed**; hoisting timing shaky; arrow implicit return was unfamiliar |
| 3 | Arrays & callbacks | **Partial**: `.map()`, `.filter()`, `.find()`, `.some()`, `filter().reduce()` chaining at **L2**; `shift`/`unshift`/`findIndex` covered, unassessed; other array topics material only |
| 4 | Objects | Studied on another laptop; reference file only; `paidOrderSummary` exercise **not attempted**; **unassessed** |
| 5 | Deeper JS | Lexical scope + closures taught (closure prediction check **not answered**); `this`, `call`/`apply`/`bind` shown, unverified; other listed topics overview only |
| 6 | DOM & browser JS | **Not started** (skeleton notes; tiny experiments not counted) |
| 7 | Async JS (event loop, promises, async/await, fetch) | **Not started** (skeleton notes) |
| 8–13 | React | **Not learned** (skeletons) |
| 14–19 | Node.js, HTTP, Express, REST, auth | **Not learned** (skeletons) |
| 20–23 | MongoDB, operations, Mongoose, advanced | **Not learned** (skeletons) |
| 24–27 | Full-stack MERN | **Not learned** |
| 28–30 | Deployment, testing/debugging, revision | **Not learned** |

Full topic lists and Orqestra usage: `docs/LEARNING_MAP.md`.

### Learner self-report correction (2026-12-28)

The MERN notes only cover JavaScript Days 1–5, so the learner was asked
directly about the rest:

- **React (plain JS):** "I want to start doing on building flow, I will
  practice it" → **no React app built yet**; React practice is done in Stage 1
  by building (not assumed).
- **Node/Express/MongoDB:** "typed some parts, watched others" → tutorials
  were partly typed along, partly watched. Recognition-heavy; no verified
  skill yet → Stage 2 plain-JS build.
- **Bridge format:** "mix of both" → generic drills for shaky JS topics +
  Orqestra-domain (releases) mini-project.
- **TypeScript:** new → Stage 3 after plain JS.
- **Decision:** Orqestra code paused; Practice Bridge Stages 1–3 first
  (`docs/DEVELOPMENT_PLAN.md` §2, ADR-011). No level awarded from tutorials.

### Known shaky / to re-verify

- **Hoisting timing:** `var` → `undefined` before declaration; `let`/`const` →
  `ReferenceError` (TDZ). Learner had these swapped.
- **Closures:** taught; prediction (`next()`, `next()`, `other()`, `next()`)
  not yet answered with reasoning.
- **`this` / call-apply-bind:** shown, not verified.
- **Arrow implicit vs block return:** unfamiliar; needs practice.
- **Core gap:** converting explanations into independent code — exercises
  must be attempted by the learner, not read.
- **Day 3/4 unverified methods:** `push`/`pop`, `slice`/`splice`, `includes`,
  `forEach`, `every`, `reduce` alone, `sort`, mutating vs non-mutating rules;
  all Day 4 object concepts.

### Verified L2 concepts (code evidence in MERN repo)

| Concept | Evidence |
| --- | --- |
| Functions as values (pass vs call) | 3-call and 4-call callback functions; fixed missing call after feedback |
| `.map()` | `prices.map((price) => price + price / 10)` → `[110, 275, 44]`, original unchanged |
| `.filter()` | `prices.filter((p) => p < 200)` → `[100, 40]`, original unchanged |
| `.find()` | `prices.find((n) => n < 200)` → `100`, original unchanged |
| `.some()` | `scores.some((n) => n >= 80)` → `true` |
| Chaining `filter().reduce()` | `orders.filter(...).reduce(...)` → `320` |

### Confirmed working preferences

- One concept at a time; one next action per reply; stop and wait.
- For every new method/concept: mutates or returns new? · variable needed? ·
  execution order?
- AI generates only small teaching snippets; the learner types them, runs
  them, breaks them and explains them.
- **Every code change must be made visible:** show how to see it in the
  **backend** (request, command, status/response, log/DB, failure case) and in
  the **UI** (route, action, visible before → after, Network tab), or state
  which side does not exist yet. Never just "it works". (Recorded 2026-12-28 —
  `AGENTS.md` §9.)
- **Main work in VS Code; drills elsewhere only if required (2026-12-28):**
  the real **production Orqestra** is built in VS Code only; concepts are
  taught just-in-time inside app code. No standalone practice files in the app
  workspace; a tiny concept drill is optional and may be run in an online
  compiler/other editor if truly needed.
- **Build production app directly, no bridge (2026-12-28, ADR-013):** learner
  rejected the practice bridge and wants the production Orqestra codebase
  directly in `/Users/jaisurya/orqestra` with the real stack (React TS + Vite,
  Node TS + Express, MongoDB/Mongoose). TypeScript is learned just-in-time from
  the first server file.

---

## 2. Orqestra learning log

### 2026-12-28 — Project setup (documentation only)

- **Taught:** nothing new in code. Set up the Orqestra repo structure,
  documentation, AI mentoring rules, and the ChatGPT context file.
- **Learner did:** reviewed/requested the setup (no code written).
- **Evidence:** folders and docs created; no application code, no installs,
  no models, no Git repo yet.
- **Level changes:** none.
- **Still shaky:** all baseline shaky items above remain.
- **Open questions:** see §4.
- **Next action:** review the setup and approve (or request changes).

### 2026-12-28 — Preference added: see every change visibly in UI and backend

- **Learner requested:** after every code change, be shown exactly what
  changed and how it works visibly — in the backend (request/response) and in
  the UI.
- **Recorded in:** `AGENTS.md` §9 (visible change rule), live preference
  update; `CHATGPT_PROJECT_CONTEXT.md` teaching preferences + response format;
  `docs/DEVELOPMENT_PLAN.md` task template + Task 1; `docs/DECISIONS.md`
  ADR-010; `docs/PROGRESS.md` update rules.
- **Level changes:** none. **Next action unchanged.**

### 2026-12-28 — Position corrected + Practice Bridge plan adopted

- **Taught:** no code concept yet (planning + diagnostics turn).
- **Learner did:** answered the three diagnostic questions:
  React not built yet (learn by building); Node/Express/MongoDB tutorials
  partly typed along, partly watched; bridge format = mix of generic drills
  and an Orqestra-domain (releases) mini-project.
- **Evidence:** the answers themselves. No code written → **no level
  changes**; tutorials/recognition do not count as L1/L2.
- **Plan adopted:** Bridge Stages 1–3 before Orqestra Task 1
  (`docs/DEVELOPMENT_PLAN.md` §2, ADR-011). Bridge code outside this repo
  until Stage 4.
- **Still shaky (be honest — all of these are unverified):**
  JS async (event loop, promises, `async`/`await`, `fetch`), closures
  prediction, `this`/call-apply-bind, hoisting timing, arrow implicit return,
  independent coding; React; Node/Express/MongoDB; TypeScript.
- **Open questions:** exact bridge folder location (suggested
  `/Users/jaisurya/orqestra-bridge/`) — confirm when first script is created.
- **Next action (exactly one):** Stage 1 warm-up — write and run a tiny
  `setTimeout` script showing synchronous-before-asynchronous output order,
  then explain why the output order is what it is.

### 2026-12-28 — Preference: build the real releases app directly

- **Learner said:** "no i will read the example like warmup but i want to code
  the real app" — reads the tiny example briefly, but wants to apply concepts
  by coding the releases app itself, not separate practice drills.
- **Plan adjusted:** Stage 1 is now project-driven — build the releases React
  JS app step by step (scaffold → hardcoded list → form/state → async fetch →
  router). Short warm-up reads allowed; no generic exercise track; shaky JS
  taught just-in-time inside app code.
- **Taught:** no code yet (planning turn).
- **Level changes:** none. **Still shaky:** async, React, closures prediction,
  `this`, hoisting, Node/Express/MongoDB, TypeScript.
- **Open questions:** confirm Vite scaffold command/port when learner runs it.
- **Next action (exactly one):** create `/Users/jaisurya/orqestra-bridge/`,
  scaffold `client/` with Vite React (plain JS), run `npm run dev`, report the
  local URL and visible page content.

### 2026-12-28 — Clarified: learn only by building the app in VS Code (no warm-ups)

- **Learner said:** "i want to learn by building app in vscode i dont want to
  run the warmup and all".
- **Recorded preference:** no warm-up scripts, no output-prediction drills, no
  separate generic exercises. Everything is taught just-in-time while building
  the real releases app in VS Code.
- **Docs updated:** `AGENTS.md` live preference, `docs/DEVELOPMENT_PLAN.md` §2,
  `docs/PROGRESS.md`, this file.
- **No code, no level changes. Still shaky:** async, React, closures
  prediction, `this`, hoisting, Node/Express/MongoDB, TypeScript.
- **Next action (exactly one):** scaffold React JS `client/` with Vite, open
  `/Users/jaisurya/orqestra-bridge` in VS Code, run `npm run dev`, report URL
  and visible page.
  — ✳️ Superseded later same day by ADR-013 (production app directly in
  `/Users/jaisurya/orqestra`, starting with M1 Task 1 server skeleton).

### 2026-12-28 — Decision: build the production app directly (no bridge)

- **Learner said:** "but i want to develop the production app i said."
- **Decision (ADR-013):** drop `/Users/jaisurya/orqestra-bridge/` and plain-JS
  prototype; build real Orqestra in `/Users/jaisurya/orqestra` with the fixed
  TypeScript stack. Start M1 Task 1 (server skeleton + `/api/v1/health`), then
  deadline feature order inside production structure. Tests/CI/Docker/E2E
  deferred; TypeScript/React/Express/Mongo taught just-in-time.
- **Evidence:** no code written yet (decision turn). **No level changes.**
- **Still shaky:** TypeScript (new), React, async JS, Node/Express, MongoDB,
  closures/`this`/hoisting. All unverified.
- **Next action (exactly one):** Task 1 Step 1 — create `server/package.json`
  and install `express` + TypeScript dev dependencies (`typescript`,
  `@types/express`, `@types/node`); report the commands' output.

### 2026-12-28 — Asked about using ChatGPT to build

- **Learner asked:** whether they can start building from ChatGPT.
- **Guidance recorded:** yes, with the AI-assisted coding contract —
  ChatGPT may explain and give small (≤15 line) snippets for one step at a
  time, but the learner types/runs them, attempts first, and brings code/errors
  here for review; never "build the whole app" prompts.
- **No code, no level changes. Next action unchanged.**

---

## 3. Note template (copy for each concept)

```md
### <Concept> — <YYYY-MM-DD>

- **Where used in Orqestra:** <file/module once it exists>
- **Why it exists (my words):**
- **Without it / with it:** <how the code would be worse / better>
- **Tiny example:** <3–10 lines>
- **Rules:** mutates original or returns new? · variable needed? · execution order?
- **Gotcha:**
- **Exercise done:** <what I wrote, command run, observed output>
- **Level:** L1/L2/L3 — evidence: <what proves it>
- **Still shaky / open questions:**
```

### Session template (copy at the end of each session)

```md
### YYYY-MM-DD — <milestone/task/topic>
- Taught:
- Learner did (exact exercises/code):
- Evidence (commands/output):
- Level changes (old -> new + why):
- Still shaky / failed:
- Open questions:
- Next action (exactly one):
```

---

## 4. Open questions / topics to revisit

### From the MERN baseline

- Closure prediction check (`next`, `next`, `other`, `next`) — unanswered.
- `this` and `call`/`apply`/`bind` — need a written exercise to verify.
- Hoisting timing (`var` vs `let`/`const`) — re-check with a small exercise.
- Arrow implicit vs block return — practise before relying on it.
- Day 3: verify `shift`/`unshift`/`findIndex`, and the still-unverified array
  methods (`push`/`pop`, `slice`/`splice`, `includes`, `forEach`, `every`,
  `reduce`, `sort`, mutating vs non-mutating).
- Day 4: attempt the `paidOrderSummary` verification exercise.
- Confirm whether the other 8 Day 5 topics exist as material (see
  `docs/LEARNING_MAP.md` notes).
- Days 6–7 (DOM, async/promises/fetch) are prerequisites before backend/React
  work — schedule them or learn just-in-time.

### Orqestra-specific (decide when the milestone starts)

- TypeScript basics lesson (before Task 1).
- Node.js / npm / package.json / ES modules (before Task 1).
- HTTP and Express basics (before Task 1).
- How `fetch` + async/await work in React (before M4).
- JWT token storage decision and why (before M3/M4).
- Mongoose embed vs reference for incidents (before M9).
- What background jobs are and why Redis/BullMQ (before M11).
- What real-time push is and how Socket.IO rooms work (before M11).

---

## 5. Rules for updating this file

- Never record a level from intent, reading or "yes I understand".
- Every level needs evidence: code the learner wrote, an explanation he gave,
  or a verified command output.
- If a later session shows a gap, lower the level and note why.
- Keep the single next action consistent with `docs/PROGRESS.md`.
- Mirror any new learner preference into `AGENTS.md` §3.
