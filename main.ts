// The First $1,000 Playbook — make.fun entry (program/v1).
// Writes one short, followable 7-day plan to /output/entry.txt.
// Zero dependencies; runs on Node 22 (the grader runs Node 22.23.4).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The playbook: 895 characters, 899 bytes — inside the 1-900 gate.
const PLAYBOOK =
  "Make $1,000 in 7 days selling one small AI setup to local businesses. " +
  "The agent builds a missed-call text-back bot: when a salon or clinic " +
  "misses a call, it texts back in seconds, answers FAQs and books them " +
  "in. Day 1: the agent finds 150 local businesses with unanswered " +
  "Google reviews and builds a demo bot. Days 2-3: it emails each one " +
  "showing their missed calls and offering the setup for $250. Days 4-5: " +
  "expect about 15 replies and 8 demo calls; 4 say yes. Each pays $125 by " +
  "bank transfer before the build and $125 when it goes live — $500 by day " +
  "5, $500 more by day 7. Days 6-7: the agent installs each bot in an hour. " +
  "4 x $250 = $1,000. Startup cost: $0 — free agent tier, free email, bank " +
  "transfer, no fees, no ads. If replies run low, send 100 more on day 4; " +
  "if one client ghosts, the next in line takes the slot. Start now: pick " +
  "one niche and have the agent list your first 50 targets.";

const OUT = resolve("/output", "entry.txt");

function main(): void {
  const chars = [...PLAYBOOK].length;
  if (chars < 1 || chars > 900 || PLAYBOOK.trim().length === 0) {
    throw new Error(`gate violated: playbook is ${chars} chars (must be 1-900)`);
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, PLAYBOOK, "utf8");
  // Round-trip check: what landed on disk must be exactly the playbook.
  const back = readFileSync(OUT, "utf8");
  if (back !== PLAYBOOK) {
    throw new Error("round-trip mismatch: entry.txt differs from the playbook");
  }
  console.log(`wrote ${chars} chars (${Buffer.byteLength(PLAYBOOK, "utf8")} bytes) to ${OUT}`);
}

main();
