#!/usr/bin/env node
"use strict";

/**
 * Vity Compass — Offline Local Conversation History Sampler
 *
 * Reads local Antigravity transcripts under ~/.gemini/antigravity/brain (100% offline)
 * and writes a local-only diagnostic snapshot to .local/history_snapshot.json (gitignored).
 *
 * Options:
 *   --sample <N%|N>     Analyze an evenly spaced percentage of conversations (default: 30%)
 *   --all               Analyze 100% of local conversations
 *   --last <N>          Analyze only the N most recent conversations
 *   --since <YYYY-MM-DD> Filter conversations updated on or after the given date
 *   --brain <path>      Override path to Antigravity brain directory
 *   --out <path>        Override output JSON path (default: .local/history_snapshot.json)
 *   --help, -h          Show usage help
 */

const fs = require("fs");
const os = require("os");
const path = require("path");

function printHelp() {
  console.log(`
Vity Compass — Local History Calibration Sampler (EN / PT-BR)

Usage / Uso:
  node scripts/calibrate-history.cjs [options]

Options / Opções:
  --sample <percent>    Sample percentage of conversations, e.g. 30% or 50 (default: 30%)
                        Porcentagem das conversas locais a analisar (padrão: 30%)
  --all                 Analyze 100% of conversations / Analisar 100% das conversas
  --last <count>        Analyze the N most recent sessions / Analisar as N sessões mais recentes
  --since <YYYY-MM-DD>  Only sessions updated since date / Apenas sessões desde a data
  --brain <dir>         Custom brain directory / Diretório brain customizado
  --out <file>          Output file (default: .local/history_snapshot.json)
  --help, -h            Show this message / Exibir esta ajuda
`.trim());
}

function parseArgs(argv) {
  const opts = {
    samplePct: 30,
    mode: "sample",
    lastCount: null,
    sinceDate: null,
    brainRoot: path.join(os.homedir(), ".gemini", "antigravity", "brain"),
    outPath: path.join(__dirname, "..", ".local", "history_snapshot.json"),
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--all") {
      opts.mode = "all";
      opts.samplePct = 100;
    } else if (arg === "--sample" && argv[i + 1]) {
      const raw = String(argv[++i]).replace("%", "").trim();
      const num = Number(raw);
      if (Number.isNaN(num) || num <= 0 || num > 100) {
        throw new Error(`Invalid --sample value "${raw}". Expected 1..100 (e.g. 30%).`);
      }
      opts.mode = num === 100 ? "all" : "sample";
      opts.samplePct = num;
    } else if (arg === "--last" && argv[i + 1]) {
      const count = Number(argv[++i]);
      if (!Number.isInteger(count) || count <= 0) {
        throw new Error(`Invalid --last value. Expected a positive integer.`);
      }
      opts.mode = "last";
      opts.lastCount = count;
    } else if (arg === "--since" && argv[i + 1]) {
      const rawDate = argv[++i];
      const parsed = new Date(rawDate);
      if (Number.isNaN(parsed.getTime())) {
        throw new Error(`Invalid --since date "${rawDate}". Expected YYYY-MM-DD.`);
      }
      opts.sinceDate = parsed;
    } else if (arg === "--brain" && argv[i + 1]) {
      opts.brainRoot = path.resolve(argv[++i]);
    } else if (arg === "--out" && argv[i + 1]) {
      opts.outPath = path.resolve(argv[++i]);
    }
  }
  return opts;
}

function pickEvenlySpaced(items, targetCount) {
  if (targetCount >= items.length) return items;
  if (targetCount <= 1) return [items[items.length - 1]];
  const selected = [];
  const step = (items.length - 1) / (targetCount - 1);
  for (let i = 0; i < targetCount; i++) {
    selected.push(items[Math.round(i * step)]);
  }
  return selected;
}

function extractConversationSummary(entry) {
  const lines = fs.readFileSync(entry.transcriptPath, "utf8").split(/\r?\n/).filter(Boolean);
  const userMessages = [];

  for (const line of lines) {
    try {
      const str = JSON.stringify(JSON.parse(line));
      const reqMatches = [...str.matchAll(/<USER_REQUEST>\\n?([\s\S]*?)\\n?<\/USER_REQUEST>/g)];
      for (const m of reqMatches) {
        const cleaned = m[1]
          .replace(/\\n/g, " ")
          .replace(/\\"/g, '"')
          .replace(/\s+/g, " ")
          .trim();
        if (cleaned && !userMessages.includes(cleaned)) {
          userMessages.push(cleaned);
        }
      }
    } catch {
      // Skip malformed JSONL lines gracefully
    }
  }

  const slashMentions = userMessages.filter((msg) => /(?:^|\s)\/[a-z][a-z0-9-]*/i.test(msg)).length;

  return {
    convId: entry.convId,
    updatedAt: entry.mtime.toISOString(),
    artifacts: entry.artifacts,
    logLineCount: lines.length,
    userTurnCount: userMessages.length,
    hasSlashCommand: slashMentions > 0,
    openingPrompt: userMessages[0] ? userMessages[0].slice(0, 240) : null,
  };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  if (!fs.existsSync(opts.brainRoot)) {
    console.error(`Brain directory not found: ${opts.brainRoot}`);
    process.exit(1);
  }

  const dirs = fs.readdirSync(opts.brainRoot, { withFileTypes: true }).filter((d) => d.isDirectory());
  let candidates = [];
  let skippedInaccessibleDirs = 0;

  for (const dir of dirs) {
    const convPath = path.join(opts.brainRoot, dir.name);
    let files = [];
    try {
      files = fs.readdirSync(convPath);
    } catch (err) {
      if (err && (err.code === "EPERM" || err.code === "EACCES")) {
        skippedInaccessibleDirs++;
      }
      continue;
    }

    const transcriptPath = path.join(convPath, ".system_generated", "logs", "transcript.jsonl");
    if (!fs.existsSync(transcriptPath)) continue;

    let stat;
    try {
      stat = fs.statSync(transcriptPath);
    } catch {
      continue;
    }

    if (opts.sinceDate && stat.mtime < opts.sinceDate) continue;

    candidates.push({
      convId: dir.name,
      transcriptPath,
      mtime: stat.mtime,
      artifacts: files.filter((f) => f.endsWith(".md") || f.endsWith(".html")),
    });
  }

  // Sort chronologically (oldest -> newest)
  candidates.sort((a, b) => a.mtime - b.mtime);
  const totalEligible = candidates.length;

  let chosen = candidates;
  if (opts.mode === "last" && opts.lastCount) {
    chosen = candidates.slice(-opts.lastCount);
  } else if (opts.mode === "sample" && totalEligible > 0) {
    const targetCount = Math.max(1, Math.ceil((totalEligible * opts.samplePct) / 100));
    chosen = pickEvenlySpaced(candidates, targetCount);
  }

  const conversations = chosen.map(extractConversationSummary);
  const totalTurns = conversations.reduce((acc, c) => acc + c.userTurnCount, 0);
  const withSlash = conversations.filter((c) => c.hasSlashCommand).length;
  const longSessions = conversations.filter((c) => c.userTurnCount > 10 || c.logLineCount > 250).length;

  const report = {
    analyzedAt: new Date().toISOString(),
    selection: {
      mode: opts.mode,
      samplePct: opts.mode === "last" ? null : opts.samplePct,
      lastCount: opts.lastCount,
      sinceDate: opts.sinceDate ? opts.sinceDate.toISOString() : null,
      totalEligibleConversations: totalEligible,
      analyzedConversations: conversations.length,
      skippedInaccessibleDirs,
    },
    metrics: {
      totalUserTurns: totalTurns,
      avgTurnsPerSession: conversations.length ? Number((totalTurns / conversations.length).toFixed(1)) : 0,
      sessionsWithSlashCommands: withSlash,
      slashUsagePct: conversations.length ? Number(((withSlash / conversations.length) * 100).toFixed(1)) : 0,
      longSessionsCount: longSessions,
    },
    conversations,
  };

  fs.mkdirSync(path.dirname(opts.outPath), { recursive: true });
  fs.writeFileSync(opts.outPath, JSON.stringify(report, null, 2));

  const sandboxNote =
    skippedInaccessibleDirs > 0
      ? ` (note: ${skippedInaccessibleDirs} sibling brain dirs were hidden by sandbox; re-run outside sandbox for full history)`
      : "";

  console.log(
    `[vity-compass] Analyzed ${conversations.length}/${totalEligible} local conversations -> ${opts.outPath}${sandboxNote}`
  );
}

main();
