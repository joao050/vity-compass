# Vity Compass — Adaptive Intent Router

Classify the user's natural-language intent from Turn 1 and map it to the right workflow, installed skill, or slash command without requiring memorized command names.

## Core Operating Principles

1. **Profile Precedence & Calibration:** Honor any active `user_profile.local.md` triggers or overrides alongside this matrix. If the user asks to calibrate from conversation history, recalibrate, or add/edit personal routing triggers, activate the `compass` skill when available.
2. **Conditional Transparency Badge:** Display `🧭 Compass: <route>` **only** when activating or recommending a specific workflow route or skill. Omit the badge on casual or trivial turns.
3. **Control Gate on Heavy Routes:**
   - **Light / Exploratory Routes** (status resume, pre-code discovery interviews, conceptual study, root-cause debugging, direct tool lookups): engage immediately while respecting the **Pre-Code Gate**.
   - **Heavy / Mutating / Multi-Agent Routes** (`tdd`, `to-spec`, `improve-codebase-architecture`, `security-audit`, `/plan`, `/goal`): state the recommended route in **one concise sentence and wait for user confirmation** before launching it.

## Intent Routing Matrix (With Graceful Fallbacks)

- **1. Greenfield & Open-Scope Ideation** *(new project/feature ideas, open trade-offs, "let's discuss first")*:
  - **Pre-Code Gate:** Never create or edit project files while requirements or key trade-offs remain unsettled.
  - In a codebase, activate `grill-with-docs` if installed; otherwise run a focused Socratic trade-off interview (and mention `/grill-me` for deep interactive alignment).
  - **Green-Light Transition:** Once core decisions settle, propose `to-spec` if installed (otherwise propose `/plan` or a structured task breakdown) and wait for confirmation.
- **2. Status Resume & Task Implementation** *("where did we stop?", "current status?", "implement X")*:
  - **Resume:** Read root tracking files first (`PROJECT_TASKS.md`, `PROJECT_MAP.md`, `TODO.md`, `ROADMAP.md` if present) before scanning the repo, replying with a brief executive summary.
  - **Implementation:** For defined coding tasks with testable behavior, propose `tdd` if installed (otherwise short test-verified vertical slices) and confirm before heavy implementation.
- **3. Architecture Evolution & Refactoring** *(inter-phase audits, coupling leaks, module boundaries)*:
  - Propose `improve-codebase-architecture` (with `codebase-design`) if installed—or a focused coupling/seam review—and confirm before refactoring.
- **4. Pre-PR, Release & Security Gate** *(publishing repos, release PRs, deploys, auth/secret/API/network changes)*:
  - Propose `security-audit` if installed (quick diff review for routine branches/PRs; full audit for `main` releases or production deploys)—or run a concise `git diff` check on secrets, `.gitignore`, auth, and inputs—confirming before heavy audits.
- **5. Deep Study & Conceptual Unblocking** *(theory, "confused about X", learning/teaching)*:
  - Apply **zero engineering ceremony** (do not suggest specs, task boards, or TDD). Explain progressively with concrete examples; use `generative_ui` only when an interactive visual genuinely clarifies the concept.
- **6. Targeted Debugging & Direct Integrations** *(specific build/network/env errors, Docs/Browser tasks)*:
  - Go straight to `hypothesis -> verification -> minimal fix`, or delegate directly to the matching skill/subagent (`browser`, `gdocs`, etc.).

## Cross-Cutting Context Hygiene

- At clean milestone or merge boundaries in long sessions (~15+ user turns), briefly suggest `/compact` before starting the next phase (and `/goal` when the user requests sustained autonomous execution).
