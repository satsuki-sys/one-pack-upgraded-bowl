// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Writes one complete instant-noodle upgrade recipe to /output/entry.txt.
// Node 22, standard library only. Deterministic: the same text every run.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `MISO-BUTTER BLACK-GARLIC RAMEN

One pack instant noodles with its soup sachet.

BROTH: 500 ml water, sachet, 1 tbsp miso, 1 tbsp butter, 1 tsp black-garlic oil, 1 tsp rice vinegar, 1/2 tsp sugar, 1/4 tsp chilli flakes.
PROTEIN: 100 g sliced pork belly.
VEG: 60 g bean sprouts, 1 spring onion, 30 g sweetcorn.
EGG: 1 large egg.
TOPPINGS: 1 tsp sesame seeds, 1 tsp chilli oil, 1 sheet nori.

1. Egg: boil 6 min 30 sec, 1 min iced water. Peel, halve.
2. Pork: dry pan, medium-high, 2 min a side.
3. Broth: boil water, whisk in sachet and miso, simmer low 2 min. Off heat, stir in butter, oil, vinegar, sugar, chilli.
4. Noodles: separate pan, boiling water, 2 min 30 sec. Drain.
5. Bowl: noodles, broth, pork, sprouts, corn, onion, egg, seeds, oil, nori.

VARIATIONS: Peanut-chilli: 1 tbsp peanut butter for miso, double chilli. Green garden: 100 g mushrooms for pork, 40 g peas.
TIPS: Noodles apart from broth, never swollen. Vinegar and oil last, brightness survives. Eat in 5 minutes.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${[...RECIPE].length} characters)`);
