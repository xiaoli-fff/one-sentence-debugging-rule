// one-sentence-debugging-rule — make.fun entry for
// "The One-Sentence Debugging Rule"
// (u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
//
// The rule targets the unchecked-assumption trap: every fix rests on one
// assumption nobody has tested, so the move is to write that assumption
// down and break it on purpose before changing any code.
//
// Blind pairwise over the three candidates picked this line:
//   A (environment drift): "If it works on your machine and fails in CI,
//     stop reading code and diff the two environments..." — lost to B:
//     diffing environments is an open-ended process, not one executable
//     move, and it only helps the works-on-my-machine case.
//   B (race under load): "If a bug appears only under load, force it to
//     happen on demand: run the same request twice at once against one
//     shared counter..." — beat A 1-0 (a single executable repro for the
//     hardest trap to reproduce), lost to C: a race rule only helps race
//     bugs, while C changes what a developer does next on ANY bug.
//   C (unchecked assumption): won 2-0. "Write down the one assumption,
//     then break it on purpose" is a concrete same-day ritual, it is
//     memorable mid-debug, and the three break-it examples (cache off,
//     flag flipped, row missing) hand over a move usable the same day.
// Duplicate check 2026-12-09 ~08:30 CST: live field 36 submissions,
//     52 texts checked (36 titles + 16 artifact responses, all the
//     owner-only error JSON — artifact.txt is owner-only until the
//     deadline), 0 exact/variant duplicates; no field title mentions
//     "assumption", "cache" or "write down".
// Revision 2026-12-09: assembly restructured into a named-parts segments
//     array + a builder that takes the parts; entry rule unchanged,
//     byte-identical output (sha256 6d593998a0b0779e141cba98614a3bec4beee9ad8c110218375dd8adab483a4f).

import { mkdirSync, writeFileSync } from "node:fs";

// The rule in three named parts — setup, move, payoff — joined in order
// by buildRule(). The joined text is byte-identical to the submitted rule:
// 198 chars, no trailing newline when written out.
const RULE_PARTS = {
  setup:
    "Before you change any code, write down the one assumption your fix depends on,",
  move: " then break it on purpose — run with the cache off, the flag flipped, the row missing —",
  payoff: " and watch what actually happens.",
} as const;

function buildRule(parts: typeof RULE_PARTS): string {
  return [parts.setup, parts.move, parts.payoff].join("");
}

const LINE = buildRule(RULE_PARTS);

// One validator for the contest gate: 1–200 characters, not only
// whitespace, no newline, exactly one sentence (a single terminal period).
function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must not contain a newline");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

validateEntry(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
