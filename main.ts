// Gold or Bitcoin: One Line, One Year Out — entry program.
//
// All this program does is write one line to /output/entry.txt (or
// to the directory MAKEFUN_OUTPUT_DIR names). Node standard library
// only, no network, identical bytes on every run.
//
// The pick for a year out: Bitcoin. The flush toward $40,800 cleared
// the leverage, so it climbs from a washed-out base while gold sits
// at a crowded top nobody wants to chase.
import * as fs from "node:fs";
import * as path from "node:path";

const PICK =
  "Bitcoin — the flush toward $40,800 cleared the leverage, so it climbs from a washed-out base while gold sits at a crowded top.";

function checkPick(line: string): string[] {
  const faults: string[] = [];
  const total = Array.from(line).length;
  if (total < 1 || total > 140) {
    faults.push(`the pick must run 1-140 characters; it runs ${total}`);
  }
  if (line.trim().length === 0) {
    faults.push("the pick must not be empty");
  }
  if (line.indexOf("\n") !== -1 || line.indexOf("\r") !== -1) {
    faults.push("the pick must be a single line");
  }
  const closers = (line.match(/[.!?]/g) || []).length;
  if (closers !== 1 || !/[.!?]$/.test(line)) {
    faults.push("the pick must be exactly one sentence");
  }
  if (!line.startsWith("Bitcoin") || !/gold/i.test(line)) {
    faults.push("the pick must choose one side and name the other");
  }
  return faults;
}

function run(): void {
  const faults = checkPick(PICK);
  if (faults.length > 0) {
    throw new Error(`pick rejected: ${faults.join("; ")}`);
  }
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(folder, { recursive: true });
  const dest = path.join(folder, "entry.txt");
  fs.writeFileSync(dest, PICK, "utf8");
  // Confirm the write: read the file back and compare it with the
  // pick that passed the checks, so a truncated write fails here
  // instead of sending a broken entry to the judge.
  const written = fs.readFileSync(dest, "utf8");
  if (written !== PICK) {
    throw new Error("entry.txt on disk does not match the checked pick");
  }
  console.log(`wrote entry.txt (${Array.from(PICK).length} characters)`);
}

run();
