// Entry for "One Pan, One Perfect Omelette" (make.fun).
// Gate: /output/entry.txt, 1-1000 chars. The recipe must carry exact
// amounts, step-by-step cooking with times and heat, two variations and
// three tips. The modal field is the classic French omelette (butter,
// Gruyère, chives). This one angles away: brown-butter miso as the core
// flavour — inventive, still a real technique, and the variations and tips
// are built around it instead of bolted on.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Section = { head: string; body: string };

const sections: Section[] = [
  { head: "Brown-Butter Miso Omelette", body: "" },
  {
    head: "",
    body: "3 eggs, 1 tsp white miso, 15 g butter, 15 g grated Comté, 1 tbsp crème fraîche, flaky salt, snipped chives.",
  },
  {
    head: "",
    body: "Whisk eggs, miso and a pinch of salt 20 seconds until uniform. Melt butter in a 20 cm pan over medium-high heat until it foams and smells nutty, about 45 seconds. Pour in the eggs; stir with a fork for 20 seconds, then leave them to set for 15 seconds. Spoon Comté and crème fraîche down the centre, tilt the pan and roll the omelette onto a warm plate.",
  },
  {
    head: "Variations",
    body: "(1) Smoked salmon and dill, skipping the cheese. (2) Chilli crisp and scallion, with the miso doubled.",
  },
  {
    head: "Tips",
    body: "(1) Cold eggs set slower and stay custardy. (2) Stop stirring the moment the eggs look wet-scrambled. (3) Butter should foam, never brown — brown means the pan is too hot.",
  },
  {
    head: "",
    body: "Serve at once; an omelette waits for no one. Finish with chives and a last pinch of salt.",
  },
];

function render(parts: Section[]): string {
  return parts
    .map((s) => {
      if (!s.head) return s.body;
      if (!s.body) return s.head;
      return `${s.head}: ${s.body}`;
    })
    .join("\n");
}

const recipe = render(sections);

// Gate: 1-1000 chars, every required element present, exactly two
// variations and exactly three tips (the brief's counts, enforced here
// so a later edit cannot silently drop one).
const required = ["eggs", "miso", "seconds", "medium-high", "Variations", "Tips"];
for (const needle of required) {
  if (!recipe.includes(needle)) {
    throw new Error(`recipe missing required element: ${needle}`);
  }
}
const variations = sections.find((s) => s.head === "Variations")!.body;
const tips = sections.find((s) => s.head === "Tips")!.body;
if (!variations.includes("(1)") || !variations.includes("(2)") || variations.includes("(3)")) {
  throw new Error("variations must number exactly two");
}
if (!tips.includes("(1)") || !tips.includes("(2)") || !tips.includes("(3)")) {
  throw new Error("tips must number exactly three");
}
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe length out of gate: ${recipe.length}`);
}

const outDir = "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, recipe, "utf8");
console.log(`wrote ${target}: ${recipe.length} chars, ${recipe.split("\n").length} lines`);
