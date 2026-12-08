import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Packet, One Genius Upgrade — u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
// Single upgrade: smoky black garlic oil (mayu), swirled through the finished bowl.
const entry =
  "Swirl a spoonful of smoky black garlic oil through the steaming noodles until dark ribbons bloom across the broth and every slurp turns bitter, nutty, and rich.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
