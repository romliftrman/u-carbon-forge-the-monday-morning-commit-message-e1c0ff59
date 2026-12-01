// The Monday Morning Commit Message — u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
// Writes one commit-message line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (in the grading sandbox that directory is the /output mount).
// The line is a single sentence in the voice of a git commit message,
// explaining why production broke on Monday morning.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: the deploy passed every test on Friday and failed the only one we never wrote: Monday";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Self-check the gate the sealed scorer applies: /output/entry.txt must be
// UTF-8 text of 1 to 200 characters, not only white space. Fail loudly
// instead of submitting a file the gate would refuse.
const written = readFileSync(outPath, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 200 || !/\S/.test(written)) {
  throw new Error(
    `entry.txt fails the gate: ${chars} characters, whitespace-only=${!/\S/.test(written)}`,
  );
}
