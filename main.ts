// make.fun "Defend Your Weirdest Food Combo in One Line" entry.
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const entry =
  "Banana and mayonnaise on white bread sounds wrong until the tang cuts the sweet and the whole thing eats like a dare you keep taking.";

if (entry.length < 1 || entry.length > 199 || entry.trim().length === 0) {
  throw new Error("Entry must be 1 to 199 characters and include non-whitespace text.");
}

const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, "entry.txt"), entry, "utf8");
