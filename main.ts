// Gold or Bitcoin: One Line, One Year Out — entry program.
//
// Writes exactly one line to /output/entry.txt (or to the directory
// $MAKEFUN_OUTPUT_DIR names). Node standard library only, no network,
// same bytes on every run.
//
// The pick, a year out: Bitcoin. The flush toward $40,800 cleared
// the leverage, so it climbs from a washed-out base while gold sits
// at a crowded top nobody wants to chase.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin — the flush toward $40,800 cleared the leverage, so it climbs from a washed-out base while gold sits at a crowded top.";

type Problem = string;

function validate(text: string): Problem[] {
  const problems: Problem[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    problems.push(`entry must be 1..140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line");
  }
  const endings = (text.match(/[.!?]/g) ?? []).length;
  if (endings !== 1 || !/[.!?]$/.test(text)) {
    problems.push("entry must be exactly one sentence");
  }
  if (!/^Bitcoin/.test(text) || !/gold/i.test(text)) {
    problems.push("entry must pick one side and name the other");
  }
  return problems;
}

function main(): void {
  const problems = validate(LINE);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Round-trip check: what landed on disk must be exactly the text
  // that passed validation — a partial write must fail loudly here
  // rather than ship a truncated entry to the judge.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== LINE) {
    throw new Error("entry.txt on disk differs from the validated text");
  }
  console.log(`wrote entry.txt (${[...LINE].length} characters)`);
}

main();
