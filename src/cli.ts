import { createInterface } from "node:readline/promises";
import { Game } from "./domain/Game.js";
import { createWord, type GuessResult } from "./domain/types.js";
import { InMemoryDictionary } from "./infra/InMemoryDictionary.js";

const words = [
  createWord("APPLE"),
  createWord("PEARL"),
  createWord("BRAIN"),
  createWord("HOUSE"),
  createWord("PLANT"),
  createWord("GRAPE"),
];

const dictionary = new InMemoryDictionary(words);
const rl = createInterface({ input: process.stdin, output: process.stdout });
const usePlainText = process.argv.includes("--plain-text");

async function main() {
  const game = new Game(dictionary);
  let word = "";
  while (game.status === "IN_PROGRESS") {
    word = await rl.question("Enter a word: ");
    try {
      const result = game.play(createWord(word));
      displayGuess(word, result.feedback, { plainText: usePlainText });
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      }
    }
  }
  console.log(`Game over. Status: ${game.status}`);
  rl.close();
  return;
}

function formatFeedback(
  feedback: GuessResult["feedback"],
  options: { plainText: boolean },
): string {
  if (options.plainText) {
    return feedback.join(" ");
  }

  return feedback
    .map((item) => {
      if (item === "CORRECT") return "🟩";
      if (item === "MISPLACED") return "🟨";
      return "⬛";
    })
    .join(" ");
}

function displayGuess(
  word: string,
  feedback: GuessResult["feedback"],
  options: { plainText: boolean },
) {
  console.log(word.toUpperCase().split("").join(" "));
  console.log(formatFeedback(feedback, options));
}

await main();
