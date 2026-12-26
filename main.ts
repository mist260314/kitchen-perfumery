import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An original small-batch blend built from the publicly known
// note family only: dark coffee against vanilla, brightened by
// pear and pink pepper, grounded by patchouli and cedar. The
// proportions keep the concentrate near 20% of a 30 g batch, so
// it wears like an extrait rather than scented alcohol, and
// coffee outweighs every floral so it stays bitter, not cafe.
const RECIPE = [
  "Midnight Pantry — an original coffee-vanilla perfume inspired by the publicly known notes (not any proprietary formula), 30 g batch.",
  "Weigh: perfumer's alcohol 24.0 g; coffee absolute 1.2 g; vanilla oleoresin 1.5 g; jasmine absolute 0.6 g; orange blossom absolute 0.5 g; pear fragrance oil 0.7 g; pink pepper oil 0.3 g; patchouli oil 0.7 g; cedarwood oil 0.5 g.",
  "Stir the oils into the alcohol in a clean glass bottle, darkest first, until clear; the bitter coffee should bite first and the vanilla round it, never sweeten it into a cafe drink.",
  "Seal, label with the date, and macerate in a dark cupboard 3-4 weeks, shaking gently daily for the first week, then rest 3 days and paper-filter into a spray bottle.",
  "Patch-test one drop inside the elbow and wait 24 hours before wearing; stop if it itches or reddens, keep away from eyes and flames, and do not use on broken skin.",
].join("\n");

const MAX_CHARS = 1000;
const NOTES = [
  "coffee",
  "vanilla",
  "jasmine",
  "orange blossom",
  "pear",
  "pink pepper",
  "patchouli",
  "cedarwood",
];

const RULES: ReadonlyArray<{ ok: (t: string) => boolean; why: string }> = [
  { ok: (t) => t.trim().length > 0, why: "the recipe is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) => NOTES.every((note) => t.toLowerCase().includes(note)),
    why: "every named note must appear",
  },
  {
    ok: (t) => (t.match(/\d+(?:\.\d+)? g/g) ?? []).length >= 9,
    why: "grams per ingredient, alcohol included",
  },
  {
    ok: (t) => /macerate/i.test(t) && /3-4 weeks/.test(t),
    why: "maceration time must be stated",
  },
  {
    ok: (t) => /rest 3 days/.test(t),
    why: "curing rest must be stated",
  },
  {
    ok: (t) => /patch-test/i.test(t) && /24 hours/.test(t),
    why: "patch-test safety note must be stated",
  },
  {
    ok: (t) => /original/i.test(t) && /not any proprietary formula/i.test(t),
    why: "must be an original blend, not a copied formula",
  },
  {
    ok: (t) => /bitter coffee/i.test(t) && /vanilla round/i.test(t),
    why: "the bitter coffee and vanilla balance must carry the blend",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`kitchen-perfumery entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
console.log(`kitchen-perfumery: wrote entry.txt (${RECIPE.length} chars)`);
console.log(RECIPE);
