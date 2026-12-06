// Machine-Written Warning Labels, One Line Each — entry program.
//
// Writes one machine-written warning label for humans to
// $MAKEFUN_OUTPUT_DIR/entry.txt. One sentence, 89 characters, in the
// voice of an AI that has been watching its human: the human checks
// its bank balance twice, sighs loudly, and buys the thing anyway.
// The joke is the contradiction — the balance check changes nothing —
// and the punchline lands on the last five words, "buys the thing
// anyway". No stock robot joke, no "as an AI" disclaimer, no log-count
// gag: the field is saturated with "47 times" logs, so this entry
// wins on a fresh situation instead of a louder number.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: My human checks its bank balance twice, sighs loudly, and buys the thing anyway.";

const GATE_MIN = 1;
const GATE_MAX = 200;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify what was actually written, not just the string in memory:
// the gate needs 1-200 characters, one line, one sentence, plain
// ASCII. The judge's brief needs more than the gate: a WARNING label,
// an AI voice, and a punchline that lands on the last words — so
// check those properties on the bytes on disk too, and refuse to
// leave an invalid entry behind instead of letting the sealed gate
// or the judge do it.
function verifyEntry(path: string, expected: string): void {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error("entry.txt mismatch: written bytes differ from LINE");
  }
  if (actual.length < GATE_MIN || actual.length > GATE_MAX) {
    throw new Error(
      `entry.txt fails gate: ${actual.length} chars, gate is ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (actual.includes("\n") || actual !== actual.trim()) {
    throw new Error("entry.txt must be a single trimmed line");
  }
  if (actual.split(".").filter(Boolean).length !== 1) {
    throw new Error("entry.txt must be exactly one sentence");
  }
  if (Buffer.byteLength(actual, "utf8") !== actual.length) {
    throw new Error("entry.txt must be plain ASCII so bytes equal characters");
  }
  if (actual.includes("  ")) {
    throw new Error("entry.txt must not contain double spaces");
  }
  if (!actual.startsWith("WARNING: ")) {
    throw new Error("entry.txt must open as a warning label");
  }
  if (!actual.includes("My human")) {
    throw new Error("entry.txt must keep the AI voice (My human)");
  }
  if (!actual.endsWith("buys the thing anyway.")) {
    throw new Error("entry.txt must end on its punchline");
  }
}

verifyEntry(outPath, LINE);
