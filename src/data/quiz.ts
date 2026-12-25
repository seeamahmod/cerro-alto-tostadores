import { coffees, type Coffee } from "./coffees";

type Score = (c: Coffee) => number;
export type Question = { id: string; title: string; options: { label: string; text: string; score: Score }[] };

export const questions: Question[] = [
  {
    id: "how",
    title: "How do you make coffee at home?",
    options: [
      { label: "Pour over or drip", text: "Paper, kettle, patience", score: (c) => (c.roast === "Light" ? 2 : 0) },
      { label: "Espresso machine", text: "Small cup, big noise", score: (c) => (c.recipe.method === "Espresso" ? 3 : c.roast === "Light" ? 0 : 1) },
      { label: "Moka pot", text: "On the stove, every morning", score: (c) => (c.recipe.method === "Moka pot" ? 3 : c.roast === "Light" ? 0 : 1) },
      { label: "French press", text: "One big pot for everyone", score: (c) => (c.recipe.method === "French press" ? 3 : c.cup.body >= 3 ? 1 : 0) },
    ],
  },
  {
    id: "milk",
    title: "What goes into the cup?",
    options: [
      { label: "Only coffee", text: "Black, thank you", score: (c) => (c.roast === "Light" ? 1 : 0) },
      { label: "Milk or oat milk", text: "A good half of the cup", score: (c) => c.cup.body - 2 },
      { label: "Sugar or panela", text: "No apologies", score: (c) => c.cup.sweetness - 3 },
    ],
  },
  {
    id: "snack",
    title: "Pick something from the table.",
    options: [
      { label: "A bowl of berries", text: "Ripe and a bit messy", score: (c) => (c.families.includes("Fruit") ? 3 : 0) + (c.process === "Natural" ? 1 : 0) },
      { label: "A cup of jasmine tea", text: "Light and fragrant", score: (c) => (c.families.includes("Floral") ? 4 : 0) },
      { label: "Dark chocolate", text: "Two squares, maybe four", score: (c) => (c.families.includes("Chocolate") ? 4 : 0) },
      { label: "Caramel on toast", text: "You were a happy child", score: (c) => (c.families.includes("Caramel") ? 4 : 0) },
    ],
  },
  {
    id: "sharp",
    title: "Lemon juice on fruit salad?",
    options: [
      { label: "Yes, plenty", text: "I like things bright", score: (c) => c.cup.acidity - 2 },
      { label: "A few drops", text: "Just to wake it up", score: (c) => 2 - Math.abs(c.cup.acidity - 3) },
      { label: "Please do not", text: "Soft and round for me", score: (c) => 3 - c.cup.acidity },
    ],
  },
  {
    id: "when",
    title: "When do you want this coffee most?",
    options: [
      { label: "First thing", text: "Before I can speak", score: (c) => (c.cup.body >= 4 ? 1 : 0) },
      { label: "Mid morning", text: "With time to notice it", score: (c) => (c.altitude >= 1900 ? 1 : 0) },
      { label: "After dinner", text: "And then I want to sleep", score: (c) => (c.decaf ? 12 : 0) },
    ],
  },
];

/** The three best matches for one answer per question. Ties keep the order of the shelf. */
export function match(answers: number[]) {
  const total = (c: Coffee) => questions.reduce((sum, q, i) => sum + q.options[answers[i]].score(c), 0);
  return [...coffees].sort((a, b) => total(b) - total(a)).slice(0, 3);
}
