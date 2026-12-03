---
trigger: always_on
description: Personal calibrated routing profile for Vity Compass.
---

# Personal Compass Profile (Example Template / Modelo de Exemplo)

<!--
  EN: Copy or let the `compass` skill generate `rules/user_profile.local.md` (gitignored).
      Keep this file outside `rules/` so example rules do not consume your active token budget.
  PT: Copie ou peça para a skill `compass` gerar `rules/user_profile.local.md` (ignorado no Git).
      Este modelo fica em `examples/` para não consumir tokens de regra ativa à toa.
-->

## User Workflow Preferences / Preferências de Fluxo

- **Transparency Badge / Badge de Transparência:** Show active route discreetly (`🧭 Compass: <route>`).
- **Pre-Code Alignment / Alinhamento Pré-Código:** Always align requirements before creating files on greenfield ideas.
- **Context Hygiene / Higiene de Contexto:** Suggest `/compact` after completing milestones in sessions longer than 15 turns.

## Custom Personal Triggers / Casos Personalizados do Usuário

- **Trigger:** When starting or resuming numbered tasks (e.g., `#TASK-XX`)
  - **Action:** Read the project's task board first, create a task branch, and work in short test-first slices.
- **Trigger:** Before pushing to remote or opening a release PR
  - **Action:** Run a quick diff security review and wait for explicit push confirmation.
