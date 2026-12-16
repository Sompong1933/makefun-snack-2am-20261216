import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Abon Condensed-Milk Toast Fold — 2 AM, 3 ingredients, 4 minutes

Ingredients: 2 slices white bread; 3 tablespoons beef floss (abon sapi); 1 tablespoon sweetened condensed milk.

1. Dry-toast the bread in a pan until golden on one side.
2. Spread the condensed milk thinly on the toasted sides; it is glue, not filling.
3. Pile the beef floss on one slice, cap with the other, press gently.
4. Toast 30 seconds per side until edges crisp and milk caramelizes at the seams.

Sweet, salty, crunchy, fluffy — a floss bakery bun that skipped the bakery. One pan, no plate, eaten by fridge light.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
