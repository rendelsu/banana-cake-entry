import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const text = `ONE POUND, ONE PERFECT BANANA CAKE
Ingredients - 1 pound each: flour 454 g, butter 454 g, sugar 454 g, eggs 454 g (8-9 eggs), very ripe bananas 454 g peeled. Plus 2 tsp baking powder, 1 tsp baking soda, 1 tsp salt, 2 tsp vanilla, 1 tsp cinnamon.
Method: Heat oven to 175C/350F. Grease and line a 23cm loaf pan. Beat butter and sugar 3 min until pale. Beat eggs in one by one with the vanilla. Mash bananas smooth and stir in. Fold in flour, baking powder, soda, salt, and cinnamon just until mixed. Pour in and level the top. Bake 55-65 min until golden and a skewer comes out clean. Cool 15 min in the pan, then turn out onto a rack.
Variations: 1) Fold 100 g choc chips + 2 tbsp cocoa. 2) Fold 80 g toasted walnuts, top with banana slices.
Tips: 1) Moist crumb: black-spotted bananas, don't overmix/overbake. 2) Even rise: room-temp butter/eggs, full preheat, level batter. 3) Banana flavor: very ripe fruit, vanilla/cinnamon, rest 2h before slicing.
Storage: wrap cooled loaf tightly; keeps 3 days at room temperature, slices freeze well for 2 months.`;
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
