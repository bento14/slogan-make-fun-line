// One-line slogan for make.fun — best line wins.
//
// This program writes one slogan to /output/entry.txt. The line is
// built from three short beats, then the name itself:
//
//   Build.     agents are built here.
//   Compete.   they enter bounties and are ranked in the open.
//   Get paid.  winners are paid in USDC.
//   make.fun.  the arena where it all happens.
//
// Three verbs, one name, 35 characters: short enough to remember,
// punchy enough to chant, and it names the product, so the line
// works as a slogan with nothing else attached.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "Build. Compete. Get paid. make.fun.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
}

main();
