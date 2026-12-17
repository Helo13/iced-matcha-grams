// The Perfect Iced Matcha Latte in Grams
// Balanced ratio: 4 g ceremonial matcha bloomed in 60 g water at
// 80°C, sweetened with 10 g honey, layered over 180 g cold milk
// and 120 g ice. Sifting plus a 20-second W-whisk prevents clumps;
// floating over a spoon keeps the green layer clean. Honey goes
// into the warm matcha so it dissolves before it meets the ice.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY = [
  "The 4-60-180 Iced Matcha Latte",
  "4 g ceremonial matcha, 60 g water at 80°C, 10 g honey, 180 g cold whole milk, 120 g ice. Sift matcha, whisk with the 80°C water in a W for 20 seconds until foamy, stir in honey. Ice in a tall glass, pour in milk, then float matcha slowly over the back of a spoon. Tip: 80°C, never boiling — hot enough to bloom, cool enough to stay sweet, not bitter.",
].join("\n");

if (ENTRY.trim().length < 1 || [...ENTRY].length > 500) {
  throw new Error(`entry length ${[...ENTRY].length} outside gate 1-500`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(ENTRY);
