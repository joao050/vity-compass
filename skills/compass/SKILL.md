---
name: compass
description: >-
  Interactive workflow advisor and personal profile calibrator for Vity Compass.
  Use this skill when the user asks to calibrate or recalibrate their routing profile
  from a percentage or subset of their local conversation history (e.g., 30%, 50%, 100%,
  last N sessions, or since a date), wants to add, edit, list, or remove custom personal
  routing triggers in rules/user_profile.local.md, or explicitly asks which workflow,
  skill, or slash command best fits a task.
---

# Vity Compass — Calibration & Personal Routing Skill

Manage the user's machine-local routing profile (`rules/user_profile.local.md`) and advise on workflow selection without polluting git-tracked plugin files. Respond in the same language the user is speaking.

## Path Resolution (`<PLUGIN_ROOT>`)

Because the user can invoke this skill from **any** workspace, always resolve `<PLUGIN_ROOT>` as the directory **two levels above this `SKILL.md` file** (`<PLUGIN_ROOT>/skills/compass/SKILL.md`)—never assume the current working directory is the plugin folder:

- **History sampler script:** [calibrate-history.cjs](../../scripts/calibrate-history.cjs) (`<PLUGIN_ROOT>/scripts/calibrate-history.cjs`)
- **Local snapshot output (gitignored):** `<PLUGIN_ROOT>/.local/history_snapshot.json`
- **Active personal profile (gitignored):** `<PLUGIN_ROOT>/rules/user_profile.local.md`
- **Reference profile template:** [user_profile.example.md](../../examples/user_profile.example.md) (`<PLUGIN_ROOT>/examples/user_profile.example.md`)
- **Universal routing engine:** [AGENTS.md](../../rules/AGENTS.md) (`<PLUGIN_ROOT>/rules/AGENTS.md` — **do not edit** during user calibration)

---

## Choose the Operating Mode

- **Mode A — Initial History Calibration:** The user just installed the plugin or asks to analyze `X%` / `all` / `last N` of their local conversations.
- **Mode B — Incremental Recalibration:** The user already has a `user_profile.local.md` and wants to refresh it from newer sessions.
- **Mode C — Custom Personal Triggers (Add / Edit / List / Remove):** The user wants to define, inspect, or update their own routing rules directly in plain language.
- **Mode D — Workflow Consultation:** The user asks *"which skill, command, or flow should I use for X?"*.

---

## Mode A: Initial History Calibration

1. **Determine Sample Scope:**
   - Use the user's requested scope (`--sample 30%`, `--sample 50%`, `--all`, `--last 20`, or `--since YYYY-MM-DD`). If the user did not specify a percentage, default to `--sample 30%`.
2. **Run the Offline Sampler:**
   - Execute `node "<PLUGIN_ROOT>/scripts/calibrate-history.cjs" --sample <X%>` in standard sandbox mode first.
   - Check the command output or `<PLUGIN_ROOT>/.local/history_snapshot.json`: if `selection.skippedInaccessibleDirs > 0` (meaning the terminal sandbox hid sibling `~/.gemini/antigravity/brain/*` directories), re-run the **exact same command** with `BypassSandbox: true` and the identical `toolSummary` so the full local `brain/` history can be sampled offline.
3. **Synthesize Patterns:**
   - Read `<PLUGIN_ROOT>/.local/history_snapshot.json`.
   - Summarize in 4–6 lines: conversations analyzed vs. total, average turns, natural-language vs. `/` command ratio, long-session frequency, and the top recurring opening archetypes observed.
4. **Zero Black Box Confirmation:**
   - Propose a compact set of personal rules/overrides tailored to those habits (e.g., pre-code alignment style, task/branch conventions, push confirmation gate, `/compact` threshold, badge integration with the user's global persona).
   - **Ask for user confirmation or adjustments before writing `rules/user_profile.local.md`.**
5. **Write Profile & Verify:**
   - Once confirmed, write `<PLUGIN_ROOT>/rules/user_profile.local.md` **starting with a `trigger: always_on` YAML frontmatter block** (required for non-`AGENTS.md` rule files in `rules/` to be injected on Turn 1; keep total length under ~350 tokens):
     ```markdown
     ---
     trigger: always_on
     description: Personal calibrated routing profile for Vity Compass.
     ---
     ```
   - Confirm to the user that both `.local/history_snapshot.json` and `rules/user_profile.local.md` are local-only and ignored by Git.

---

## Mode B: Incremental Recalibration

1. Read the existing `<PLUGIN_ROOT>/rules/user_profile.local.md` first so manual triggers are never lost.
2. Run [calibrate-history.cjs](../../scripts/calibrate-history.cjs) with `--last <N>` (default `15`) or `--since <YYYY-MM-DD>`, retrying with `BypassSandbox: true` if `skippedInaccessibleDirs > 0`.
3. Compare recent `openingPrompt` patterns and session metrics against the current profile.
4. Present **only net-new or shifted habits** (avoid bloating a working profile). After user confirmation, merge updates cleanly into `<PLUGIN_ROOT>/rules/user_profile.local.md`.

---

## Mode C: Manage Custom Personal Triggers

1. Read `<PLUGIN_ROOT>/rules/user_profile.local.md` if it exists; otherwise use [user_profile.example.md](../../examples/user_profile.example.md) as the structural reference.
2. Convert the user's request into a crisp, deterministic rule (`Trigger -> Action`, noting whether the action runs immediately or asks confirmation first).
3. If the user's instruction is already explicit and unambiguous, write/update `<PLUGIN_ROOT>/rules/user_profile.local.md` directly (preserving the `trigger: always_on` frontmatter) and show the exact rule added or updated; if ambiguous, ask one clarifying question first.
4. Prune redundant wording so `rules/user_profile.local.md` stays compact (`<350–400 tokens`).

---

## Mode D: Explicit Workflow Consultation

1. Inspect currently available `<skills>` and `<slash_commands>` in the session alongside [AGENTS.md](../../rules/AGENTS.md) and `<PLUGIN_ROOT>/rules/user_profile.local.md` (if present).
2. Recommend the **single best workflow/skill** (plus at most one alternative if genuinely close) in 2–4 lines, explaining why it fits and asking whether to launch it now.

---

## Guardrails

- **Never overwrite `rules/AGENTS.md`** with personal user preferences; keep `rules/AGENTS.md` universal so `git pull` updates stay conflict-free.
- **Always include `trigger: always_on` frontmatter in `rules/user_profile.local.md`:** Only `AGENTS.md` / `GEMINI.md` get implicit always-on loading without frontmatter; sibling `.md` files in `rules/` require `trigger: always_on` in YAML frontmatter to be injected into `<user_rules>` on Turn 1.
- **Privacy First:** Never copy raw credentials, tokens, or sensitive personal identifiers from conversation logs into `rules/user_profile.local.md`.
