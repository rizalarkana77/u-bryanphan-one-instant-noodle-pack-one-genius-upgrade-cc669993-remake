// Remake entry: one upgrade only, chosen for texture contrast.
// Instant noodles are soft and their broth is thin, so the fix is
// chili crisp: its oil carries flavour, its garlic and chilli flakes
// stay crunchy, and the heat builds instead of hitting all at once.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const upgrade =
  "Stir in a heaped spoonful of chili crisp: smoky oil, crunchy " +
  "garlic, and slow-building heat coat every strand, turning thin " +
  "broth glossy, fiery, and restaurant-deep.";

const chars = [...upgrade].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry.txt must be 1-180 characters, got ${chars}`);
}
if (!upgrade.endsWith(".") || upgrade.slice(0, -1).includes(".")) {
  throw new Error("entry must be exactly one sentence");
}
// Guard the three sensory beats that make the upgrade land with a
// judge: smoke, crunch, and heat that builds. Losing any one of
// them in a later edit should fail loudly, not silently weaken it.
for (const beat of ["chili crisp", "smoky oil", "crunchy garlic", "slow-building heat"]) {
  if (!upgrade.includes(beat)) {
    throw new Error(`entry lost a required sensory beat: ${beat}`);
  }
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), upgrade + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
