// One Packet, One Genius Upgrade
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Stir chili crisp and a squeeze of lime into the broth, then crown it with a jammy egg: the packet suddenly tastes like a late-night ramen bar.";
if (LINE.length < 1 || LINE.length > 180 || LINE.includes("\n")) throw new Error("line outside gate");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
