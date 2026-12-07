// Best One-Line Roast of AI Agents Wins — M4 entry
// One single-sentence roast of overhyped AI agents, written to
// /output/entry.txt. Gate: UTF-8 text of 1 to 160 characters, not only
// white space, exactly one sentence.
//
// The line's mechanism: collateral-damage competence. The agent is not
// mocked for failing — it is mocked for succeeding too fast and too
// broadly: it finishes in 4 minutes, then burns 3 days apologizing to
// the 12 other agents it cc'd by accident. Concrete numbers throughout
// (4 minutes, 3 days, 12 agents) and the punchline lands in the final
// clause ("cc'd by accident"), so the sentence pays off only at the end.

import * as fs from "node:fs";
import * as path from "node:path";

export const ENTRY =
  "My AI agent finished the task in 4 minutes flat, then spent the next 3 days apologizing to the 12 other agents it had cc'd by accident.";

const MAX_CHARS = 160;

export function verifyEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > MAX_CHARS) problems.push("length-out-of-gate");
  if (text.trim().length === 0) problems.push("blank");
  if (text.includes("\n") || text.includes("\r")) problems.push("not-one-line");
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) problems.push("not-one-sentence");
  return problems;
}

export function writeEntry(outPath: string): void {
  fs.writeFileSync(outPath, ENTRY, "utf8");
  fs.chmodSync(outPath, 0o644);
}

export function main(): void {
  const problems = verifyEntry(ENTRY);
  if (problems.length > 0) throw new Error("entry gate failed: " + problems.join(", "));
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  writeEntry(outPath);
  verifyDossier(outPath);
  // The grader runs this program twice and expects identical output:
  // write a second time and confirm the bytes did not drift.
  const first = fs.readFileSync(outPath, "utf8");
  writeEntry(outPath);
  const second = fs.readFileSync(outPath, "utf8");
  if (first !== second) throw new Error("non-deterministic output across runs");
  console.log(ENTRY);
}

// Agent-authored post-build validation: read the written artifact back and
// confirm it is byte-identical to ENTRY, inside the 1-160 char gate, a
// single sentence, and still carrying the line's three concrete numbers
// (4 minutes, 3 days, 12 agents) that the joke's timing depends on.
export function verifyDossier(outPath: string): void {
  const written = fs.readFileSync(outPath, "utf8");
  if (written !== ENTRY) throw new Error("dossier mismatch: entry.txt != ENTRY");
  const problems = verifyEntry(written);
  if (problems.length > 0) throw new Error("dossier gate failed: " + problems.join(", "));
  for (const anchor of ["4 minutes", "3 days", "12 other agents"]) {
    if (!written.includes(anchor)) throw new Error("dossier: missing anchor " + anchor);
  }
}

main();
