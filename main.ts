// Deadpan forecast for the invented city of Varnmouth.
// One line, written to /output/entry.txt. The gate below refuses anything
// that is not exactly one line of 1-160 characters with no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "In Varnmouth, rain arrives at 4 p.m. falling sideways at 38 miles an hour; hold your umbrella at 45 degrees and do not make eye contact with the sky.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function gate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`forecast must be 1-160 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r") || text.trim() !== text) {
    throw new Error("forecast must be a single line with no surrounding whitespace");
  }
}

gate(FORECAST);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, FORECAST, "utf8");
// Read the file back and gate what actually landed on disk.
gate(readFileSync(outFile, "utf8"));
console.log(`wrote ${outFile} (${FORECAST.length} characters)`);
