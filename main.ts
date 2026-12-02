 // One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the recipe text to /output/entry.txt (UTF-8, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const RECIPE_LINES: string[] = [
  "Every step has a sign.",
  "1 lb (454g) each: plain flour, soft butter, caster sugar, eggs (8 large), very ripe bananas (peeled); 2 tsp (10g) baking powder; 1 tsp (5g) salt.",
  "Oven 325°F (160°C); two lined 9x5in (23x13cm) loaf tins.",
  "1. Beat butter and sugar 5 min. Sign: pale, fluffy, no grit between fingers.",
  "2. Add eggs one at a time, 30 sec each. Sign: glossy, not curdled.",
  "3. Stir in mashed bananas. Sign: small lumps remain.",
  "4. Fold in flour, powder, salt. Sign: no white streaks.",
  "5. Bake 60-70 min. Signs: golden dome, edges shrinking from the tin, top springs back, skewer clean.",
  "6. Cool 15 min in tins; turn out.",
  "Sign of success: plush butter-yellow crumb, sticky caramel crust, banana as rich as toffee.",
  "Variations: 5 oz (140g) walnuts and 1 tsp cinnamon; or a tahini swirl (3 tbsp) with sesame on top.",
  "Tips: Moist - out at a few damp crumbs; dry skewer = overbaked. Even rise - curdled batter rises unevenly; add 1 tbsp flour. Flavour - skins more black than yellow: starch has become sugar.",
];

const RECIPE: string = RECIPE_LINES.join("\n");

const length = [...RECIPE].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry must be 1 to 1000 characters, got ${length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, RECIPE, "utf8");
console.log(`wrote ${OUTPUT_FILE} (${length} characters)`);
