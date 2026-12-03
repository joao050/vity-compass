# 🧭 Vity Compass (`vity-compass`)

**[English](#english) · [Português (PT-BR)](#português-pt-br)**

---

## English

**Vity Compass** is an open-source **Intent Router & Adaptive Workflow Compass** plugin for **Google Antigravity**, released under the [MIT License](LICENSE).

Most developers naturally express what they want by describing the *problem*, rather than memorizing slash commands (`/plan`, `/grill-me`, `/compact`, `/goal`) or manually invoking specialized skills every turn. **Vity Compass** bridges that gap automatically from Turn 1—while letting every user calibrate and evolve the router from their own local conversation history.

### ✨ Architecture: Universal Core + Personal Adaptation

1. **Layer 1 — Universal Core (`rules/AGENTS.md` · *ships with the repo*):**
   - Works **out of the box** immediately after installation—even before running any calibration.
   - **Skill-aware & fallback-safe:** Dynamically routes to specialized installed skills when available (such as architecture interviews, spec generation, TDD slices, or security audits) and falls back cleanly to built-in Antigravity workflows and slash commands when third-party skills are not installed.
   - **Persona-neutral & token-lean:** Respects whatever global agent persona you already use and stays ultra-compact to preserve your context window.

2. **Layer 2 — Living User Profile (`rules/user_profile.local.md` · *gitignored, machine-local*):**
   - **Initial calibration at your own pace:** Upon installation, ask the `compass` skill to inspect a percentage or subset of your own local conversations (e.g., `30%`, `50%`, `100%`, or your `last 20` sessions) via `scripts/calibrate-history.cjs`.
   - **Continuous recalibration:** Re-run calibration anytime (`--since YYYY-MM-DD` or `--last N`) as your workflow habits evolve.
   - **Custom personal cases:** Add your own explicit triggers in plain language (e.g., *"Whenever I mention staging deploy, run our migration checklist first"*), stored locally in `rules/user_profile.local.md` so `git pull` never overwrites your setup and `git push` never leaks personal data.

### 🔒 Privacy by Design

- **100% Offline Analysis:** `scripts/calibrate-history.cjs` reads `~/.gemini/antigravity/brain` locally on your machine with zero network calls.
- **Strict Git Boundary:** `.local/` snapshots and `rules/*.local.md` personal profiles are ignored by `.gitignore` out of the box. See [`examples/user_profile.example.md`](examples/user_profile.example.md) for a safe reference template.

### 🛠️ Quick Calibration Preview (CLI)

```bash
# Inspect an evenly spaced 30% sample of your local conversations
node scripts/calibrate-history.cjs --sample 30%

# Inspect only your 15 most recent conversations
node scripts/calibrate-history.cjs --last 15

# Inspect conversations updated since a specific date
node scripts/calibrate-history.cjs --since 2026-11-01
```

> **Project Status:** Active development — Universal routing engine (`plugin.json`, `assets/logo.svg`, `rules/AGENTS.md`), privacy boundaries, and local history sampler (`scripts/calibrate-history.cjs`) are live; the interactive `compass` calibration skill (`skills/compass/SKILL.md`) lands next.

---

## Português (PT-BR)

O **Vity Compass** é um plugin open-source (licença [MIT](LICENSE)) de **Bússola de Intenção e Roteamento Adaptativo de Fluxo** para o **Google Antigravity**.

Na prática do dia a dia, a maioria das pessoas se expressa descrevendo o **problema em linguagem natural**, sem decorar comandos `/` (`/plan`, `/grill-me`, `/compact`, `/goal`) ou lembrar o nome exato de cada skill instalada. O **Vity Compass** resolve essa fricção desde o Turno 1 — permitindo que cada pessoa adapte o roteador à sua própria rotina e histórico local.

### ✨ Arquitetura: Motor Universal + Adaptação Pessoal

1. **Camada 1 — Motor Universal (`rules/AGENTS.md` · *versionado no repositório*):**
   - Funciona **imediatamente após instalar**, mesmo sem nenhuma calibragem prévia.
   - **Consciente do ambiente (com fallback seguro):** Detecta quais skills você tem instaladas na sua máquina (entrevista de domínio, geração de specs, fatias TDD, auditoria de segurança etc.) e, caso não estejam presentes, faz *fallback* limpo para os comandos e recursos nativos do Antigravity.
   - **Neutro de persona e econômico em tokens:** Soma-se naturalmente à personalidade global que você já utiliza (ou ao agente padrão), ocupando o mínimo possível do orçamento de regras.

2. **Camada 2 — Perfil Vivo do Usuário (`rules/user_profile.local.md` · *apenas local, no `.gitignore`*):**
   - **Calibragem inicial sob medida:** Ao instalar, você pode pedir para checar uma porcentagem das suas próprias conversas locais (ex.: `30%`, `50%`, `100%` ou as `últimas 20`) usando `scripts/calibrate-history.cjs`.
   - **Recalibragem ao longo do tempo:** Rode uma nova checagem quando quiser (`--since AAAA-MM-DD` ou `--last N`) conforme seus hábitos evoluírem.
   - **Adição dos seus próprios casos:** Ensine atalhos e gatilhos pessoais direto pela conversa (ex.: *"Sempre que eu falar 'subir para homologação', execute antes o checklist X"*). Tudo fica salvo em `rules/user_profile.local.md`, protegido contra conflitos em `git pull` e sem jamais subir dados pessoais para o GitHub.

### 🔒 Privacidade desde a Fundação

- **Análise 100% Offline:** O utilitário `scripts/calibrate-history.cjs` lê `~/.gemini/antigravity/brain` localmente na sua máquina, sem qualquer chamada externa.
- **Fronteira Estrita no Git:** Relatórios em `.local/` e perfis em `rules/*.local.md` já vêm bloqueados no `.gitignore`. Confira [`examples/user_profile.example.md`](examples/user_profile.example.md) como modelo de referência.

### 🛠️ Exemplo Rápido do Amostrador Local (CLI)

```bash
# Analisar uma amostra distribuída de 30% das suas conversas locais
node scripts/calibrate-history.cjs --sample 30%

# Analisar apenas as 15 conversas mais recentes
node scripts/calibrate-history.cjs --last 15

# Analisar conversas a partir de uma data específica
node scripts/calibrate-history.cjs --since 2026-11-01
```

> **Status do Projeto:** Em construção ativa — Motor universal de roteamento (`plugin.json`, `assets/logo.svg`, `rules/AGENTS.md`), fronteiras de privacidade e amostrador local (`scripts/calibrate-history.cjs`) concluídos; a skill interativa de calibragem (`skills/compass/SKILL.md`) entra na próxima entrega.

---

## 📄 License / Licença

Released under the [MIT License](LICENSE) © 2026 João Victor Monteiro de Sousa.
