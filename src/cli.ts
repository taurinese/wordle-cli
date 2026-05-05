import { createInterface } from "node:readline/promises";
import { Game } from "./domain/Game.js";
import { createWord, type GuessResult } from "./domain/types.js";
import { InMemoryDictionary } from "./infra/InMemoryDictionary.js";
import { englishWords } from "./dictionaries/en.js";
import { frenchWords } from "./dictionaries/fr.js";

const words = process.argv.includes("--english") ? englishWords : frenchWords;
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
  if (game.status === "WON") {
    console.log(`GG! You won.`);
  } else {
    console.log(`Game over.`);
    console.log(`Secret word: ${game.revealedSecretWord}`);
  }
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
