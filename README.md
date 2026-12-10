# 🧭 Vity Compass (`vity-compass`)

**[English](#english) · [Português (PT-BR)](#português-pt-br)**

---

## English

**Vity Compass** is an open-source **Intent Router & Adaptive Workflow Compass** plugin for **Google Antigravity**, released under the [MIT License](LICENSE).

Most developers naturally express what they want by describing the *problem*, rather than memorizing slash commands (`/plan`, `/grill-me`, `/compact`, `/goal`) or manually invoking specialized skills every turn. **Vity Compass** bridges that gap automatically from Turn 1—while letting every user calibrate and evolve the router from their own local conversation history.

### ✨ Architecture: Universal Core + Personal Adaptation

1. **Layer 1 — Universal Core ([`rules/AGENTS.md`](rules/AGENTS.md) · *ships with the repo*):**
   - Works **out of the box** immediately after installation—even before running any calibration.
   - **Skill-aware & fallback-safe:** Dynamically routes to specialized installed skills when available (architecture interviews, spec generation, TDD slices, or security audits) and falls back cleanly to built-in Antigravity workflows and slash commands when third-party skills are not installed.
   - **Human control on heavy routes:** Exploratory routes engage smoothly with a Pre-Code Gate, while heavy/mutating workflows ask for a quick 1-line confirmation before launching.
   - **Persona-neutral & token-lean:** Respects whatever global agent persona you already use (~640 tokens) and shows a discreet `🧭 Compass: <route>` indicator only when a specific workflow route activates.

2. **Layer 2 — Living User Profile (`rules/user_profile.local.md` + [`skills/compass/SKILL.md`](skills/compass/SKILL.md) · *local-only*):**
   - **Initial calibration at your own pace:** Ask the agent in plain language to inspect a percentage or subset of your own local conversations (e.g., `30%`, `50%`, `100%`, or your `last 20` sessions).
   - **Continuous recalibration:** Re-run calibration anytime (`last 15` or `since YYYY-MM-DD`) as your habits evolve.
   - **Custom personal cases:** Add your own triggers directly in chat (e.g., *"Add a custom trigger to my compass: whenever I mention staging deploy, run our migration checklist first"*). Everything lives in `rules/user_profile.local.md` (gitignored), so `git pull` never overwrites your setup and `git push` never leaks personal data.

### 🚀 Installation

**Option A — Global Plugins Folder (Zero Config, Recommended):**
```bash
git clone https://github.com/joao050/vity-compass.git ~/.gemini/config/plugins/vity-compass
```
Antigravity discovers and enables `~/.gemini/config/plugins/vity-compass` automatically.

**Option B — Custom Directory via `~/.gemini/config/plugins.json`:**
Clone anywhere (e.g., `~/dev/vity-compass`) and add its parent directory to `~/.gemini/config/plugins.json`:
```json
{
  "entries": [
    {
      "path": "~/dev",
      "include_only": ["vity-compass"]
    }
  ]
}
```

> **Standalone Skill Showcase (Agensi.io):** Prefer to try or inspect the standalone on-demand `compass` skill first? Check out the official free (MIT) listing on [**Agensi.io**](https://www.agensi.io/skills/vity-compass-adaptive-workflow-for-antigravity) *(for always-on Turn-1 passive routing via `rules/AGENTS.md`, install the full Antigravity plugin above)*.

### 💬 Usage Examples (In Chat)

- **Calibrate on install:** *"Calibrate Vity Compass using 30% of my local conversations"*
- **Recalibrate later:** *"Recalibrate my compass profile from my last 15 sessions"*
- **Add your own trigger:** *"Add a personal case to my compass: whenever I open a release PR, ask before running a diff security check"*
- **Ask explicitly:** *"Which workflow or skill fits what I am about to build?"*

### 🔒 Privacy by Design

- **100% Offline Analysis:** [`scripts/calibrate-history.cjs`](scripts/calibrate-history.cjs) reads `~/.gemini/antigravity/brain` locally on your machine with zero network calls.
- **Strict Git Boundary:** `.local/` snapshots and `rules/*.local.md` personal profiles are ignored by `.gitignore` out of the box. See [`examples/user_profile.example.md`](examples/user_profile.example.md) for a safe reference template.

---

## Português (PT-BR)

O **Vity Compass** é um plugin open-source (licença [MIT](LICENSE)) de **Bússola de Intenção e Roteamento Adaptativo de Fluxo** para o **Google Antigravity**.

Na prática do dia a dia, a maioria das pessoas se expressa descrevendo o **problema em linguagem natural**, sem decorar comandos `/` (`/plan`, `/grill-me`, `/compact`, `/goal`) ou lembrar o nome exato de cada skill instalada. O **Vity Compass** resolve essa fricção desde o Turno 1 — permitindo que cada pessoa adapte o roteador à sua própria rotina e histórico local.

### ✨ Arquitetura: Motor Universal + Adaptação Pessoal

1. **Camada 1 — Motor Universal ([`rules/AGENTS.md`](rules/AGENTS.md) · *versionado no repositório*):**
   - Funciona **imediatamente após instalar**, mesmo sem nenhuma calibragem prévia.
   - **Consciente do ambiente (com fallback seguro):** Detecta quais skills você tem instaladas na sua máquina (entrevista de domínio, geração de specs, fatias TDD, auditoria de segurança etc.) e, caso não estejam presentes, faz *fallback* limpo para os comandos e recursos nativos do Antigravity.
   - **Controle humano em rotas pesadas:** Rotas exploratórias entram de forma fluida com Trava Pré-Código, enquanto fluxos pesados pedem confirmação rápida em 1 linha antes de disparar.
   - **Neutro de persona e econômico em tokens:** Soma-se naturalmente à personalidade global que você já utiliza (~640 tokens) e exibe `🧭 Compass: <route>` apenas quando uma rota específica entra em ação.

2. **Camada 2 — Perfil Vivo do Usuário (`rules/user_profile.local.md` + [`skills/compass/SKILL.md`](skills/compass/SKILL.md) · *apenas local*):**
   - **Calibragem inicial sob medida:** Ao instalar, peça em linguagem natural para checar uma porcentagem das suas próprias conversas locais (ex.: `30%`, `50%`, `100%` ou as `últimas 20`).
   - **Recalibragem ao longo do tempo:** Rode uma nova checagem quando quiser (`últimas 15` ou `desde AAAA-MM-DD`) conforme seus hábitos evoluírem.
   - **Adição dos seus próprios casos:** Ensine atalhos e gatilhos pessoais direto pelo chat (ex.: *"Adicione um caso no meu compass: sempre que eu falar 'subir para homologação', execute antes o checklist X"*). Tudo fica salvo localmente em `rules/user_profile.local.md` (ignorado no Git), protegido contra conflitos em `git pull` e sem jamais subir dados pessoais para o GitHub.

### 🚀 Instalação

**Opção A — Pasta Global de Plugins (Zero Configuração, Recomendado):**
```bash
git clone https://github.com/joao050/vity-compass.git ~/.gemini/config/plugins/vity-compass
```
O Antigravity descobre e ativa `~/.gemini/config/plugins/vity-compass` automaticamente.

**Opção B — Diretório Customizado via `~/.gemini/config/plugins.json`:**
Clone onde preferir (ex.: `~/projetos/vity-compass`) e aponte o diretório-pai em `~/.gemini/config/plugins.json`:
```json
{
  "entries": [
    {
      "path": "~/projetos",
      "include_only": ["vity-compass"]
    }
  ]
}
```

> **Vitrine da Skill Avulsa (Agensi.io):** Quer experimentar ou inspecionar primeiro apenas a skill sob demanda `compass`? Confira a vitrine oficial gratuita (MIT) na [**Agensi.io**](https://www.agensi.io/skills/vity-compass-adaptive-workflow-for-antigravity) *(para contar com o roteamento passivo desde o Turno 1 via `rules/AGENTS.md`, instale o plugin completo acima)*.

### 💬 Exemplos de Uso (Direto no Chat)

- **Calibrar na instalação:** *"Calibre o Vity Compass analisando 30% das minhas conversas locais"*
- **Recalibrar depois:** *"Recalibre meu perfil do compass com base nas minhas últimas 15 conversas"*
- **Adicionar caso próprio:** *"Adicione um caso pessoal no meu compass: sempre que eu abrir PR de release, pergunte antes de rodar revisão de segurança no diff"*
- **Consultar fluxo ideal:** *"Qual fluxo ou skill faz mais sentido para o que vou construir agora?"*

### 🔒 Privacidade desde a Fundação

- **Análise 100% Offline:** O utilitário [`scripts/calibrate-history.cjs`](scripts/calibrate-history.cjs) lê `~/.gemini/antigravity/brain` localmente na sua máquina, sem qualquer chamada externa.
- **Fronteira Estrita no Git:** Relatórios em `.local/` e perfis em `rules/*.local.md` já vêm bloqueados no `.gitignore`. Confira [`examples/user_profile.example.md`](examples/user_profile.example.md) como modelo de referência.

---

## 📄 License / Licença

Released under the [MIT License](LICENSE) © 2026 João Victor Monteiro de Sousa.
