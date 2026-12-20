// One packet of instant noodles, one genius upgrade, 180 chars max.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const sentence = "Stir chili crisp and a squeeze of lime into the broth, then crown it with a jammy egg: the packet suddenly tastes like a late-night ramen bar.";
if (sentence.length > 180) throw new Error("ramen sentence over 180");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n");
console.log("ramen sentence written:", sentence.length, "chars");
