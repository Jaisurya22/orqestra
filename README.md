# Orqestra

> **Orchestrate every engineering release.**

Orqestra is a **Release Management and Engineering Operations Platform**. It
helps software teams plan releases, manage approvals, track deployments across
QA, staging and production, investigate incidents, and keep an auditable
history of engineering activity.

> **Current status: documentation only (GitHub connected).** Repo:
> <https://github.com/jaisurya-cobay/orqestra>. No application code,
> dependencies, database models, authentication, Docker or Redis configuration
> exist in this repo yet. Everything under "planned" is a plan, not a built
> feature. See [`docs/PROGRESS.md`](docs/PROGRESS.md).
>
> **Current deadline work (3–4 days, ADR-012):** single-user Orqestra Core Demo
> in plain JS at `/Users/jaisurya/orqestra-bridge/` — React JS + Vite client,
> Express JS + MongoDB/Mongoose server.

---

## What this repository is

This is a **learning-by-building project**. Jai is learning full-stack
development (JavaScript → React → Node.js → Express → MongoDB) and is building
Orqestra one small, understood task at a time, with AI acting as a mentor and
reviewer — not as a code generator that writes the whole app.

- Product context for AI sessions: [`AI_CONTEXT.md`](AI_CONTEXT.md)
- Rules and teaching method for AI sessions: [`AGENTS.md`](AGENTS.md)
- Self-contained file to paste into a ChatGPT project:
  [`CHATGPT_PROJECT_CONTEXT.md`](CHATGPT_PROJECT_CONTEXT.md)
- Learning topics from the 30-day MERN notes, mapped to Orqestra:
  [`docs/LEARNING_MAP.md`](docs/LEARNING_MAP.md)

---

## Repository structure

```text
orqestra/
├── client/                      # React + TypeScript + Vite frontend (empty for now)
├── server/                      # Node.js + TypeScript + Express API (empty for now)
├── docs/
│   ├── ARCHITECTURE.md          # Planned system design (preliminary)
│   ├── DATABASE.md              # Planned collections, relationships, indexes (preliminary)
│   ├── API.md                   # Planned REST endpoints and conventions (preliminary)
│   ├── DEVELOPMENT_PLAN.md      # Milestones, task order, first task spec
│   ├── LEARNING_MAP.md          # Topic-wise map of the 30-day MERN notes → Orqestra
│   ├── LEARNING_NOTES.md        # Orqestra learning journal and baseline
│   ├── PROGRESS.md              # Current status, verified progress, next action
│   └── DECISIONS.md             # Lightweight architecture decision records (ADRs)
├── scripts/                     # Future helper scripts (empty for now)
├── .gitignore
├── README.md                    # This file
├── AGENTS.md                    # AI collaboration + mentoring rules
├── AI_CONTEXT.md                # Product, stack, architecture and learning context
└── CHATGPT_PROJECT_CONTEXT.md   # Self-contained context file for ChatGPT projects
```

`client/.gitkeep`, `server/.gitkeep` and `scripts/.gitkeep` exist only so Git
keeps the empty folders. They will disappear once real files are added.

---

## Documentation index

| File | What it answers |
| --- | --- |
| `AI_CONTEXT.md` | What is Orqestra? Who is it for? What stack and architecture? What is built so far? |
| `AGENTS.md` | How must any AI assistant teach, assist and behave in this repo? |
| `CHATGPT_PROJECT_CONTEXT.md` | One self-contained file for ChatGPT project context: learner profile, rules, and "why / without this / with this" for every technology and feature. |
| `docs/ARCHITECTURE.md` | How the modular monolith is planned: modules, layers, request flow, security, workflows. |
| `docs/DATABASE.md` | Preliminary entities, fields, relationships, indexes and state machines. |
| `docs/API.md` | Preliminary REST conventions and planned endpoints. |
| `docs/DEVELOPMENT_PLAN.md` | Milestone-by-milestone build plan linked to learning topics, plus the first task. |
| `docs/LEARNING_MAP.md` | Topic-wise content extracted from each day of the MERN notes and where it is used in Orqestra. |
| `docs/LEARNING_NOTES.md` | Learning baseline, Orqestra learning log and open questions. |
| `docs/PROGRESS.md` | Single source of truth for current position and next action. |
| `docs/DECISIONS.md` | Accepted and open architecture decisions. |

---

## How we work

1. **Read before acting.** `AGENTS.md`, `AI_CONTEXT.md`, `docs/PROGRESS.md`, and
   relevant decisions are read at the start of every session.
2. **One concept at a time.** Why first, then a tiny example, then one check or
   exercise. The learner writes the code.
3. **One task at a time.** Each task has a scope, acceptance criteria and
   manual test steps. Nothing outside the task is built.
4. **Evidence only.** Mastery is recorded as L1 (understood), L2 (practised),
   L3 (independent) only when there is proof.
5. **See every change visibly.** Each code change is demonstrated in the
   **backend** (request, command, status/response, log/DB state, failure case)
   and in the **UI** (route, action, visible before → after, Network tab) — or
   the missing side is stated explicitly. See `AGENTS.md` §9.
6. **Docs stay honest.** Planned features are labelled planned or preliminary.
   Progress is updated at the end of every session.

The 30-day MERN learning notes live in a separate repository at
`/Users/jaisurya/MERN` and remain the source of truth for JavaScript/React/
Node/Express/MongoDB study progress.

---

## Getting started (current phase: Practice Bridge)

Nothing is installed in this repo yet. Orqestra coding is paused while the
learner completes the **Practice Bridge** (adopted 2026-12-28,
`docs/DEVELOPMENT_PLAN.md` §2, ADR-011):

1. **Stage 1 (current):** JS async essentials + shaky-topic drills (closures,
   `this`, hoisting) + a small React JS practice build in the releases domain.
2. **Stage 2:** plain-JS Node/Express + MongoDB/Mongoose `releases` CRUD API
   (`GET/POST/PATCH/DELETE /releases`, with `400` and `409` cases).
3. **Stage 3:** minimal TypeScript bridge (convert 2–3 Stage 2 files).
4. **Stage 4 (Orqestra):** initialize Git in this folder, commit the docs,
   then start **Task 1 — Server skeleton with a health endpoint** (spec in
   `docs/DEVELOPMENT_PLAN.md` §8).

Bridge practice code lives outside this repo (suggested
`/Users/jaisurya/orqestra-bridge/`) until Stage 4.
