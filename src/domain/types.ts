import { InvalidWordError, InvalidWordLengthError } from "./errors.js";

export type Word = string & { readonly _brand: "Word" };

export function createWord(word: string): Word {
  const normalized = word.trim().toUpperCase();
  if (normalized.length !== 5) {
    throw new InvalidWordLengthError(word);
  }
  if (!/^[A-Z]+$/.test(normalized)) throw new InvalidWordError(normalized);
  return normalized as Word;
}

export type LetterFeedback = "CORRECT" | "MISPLACED" | "ABSENT";

export type GameStatus = "IN_PROGRESS" | "WON" | "LOST";

export type GuessResult = {
  feedback: LetterFeedback[];
  status: GameStatus;
  attemptNumber: number;
};

export interface Dictionary {
  contains(word: Word): boolean;
  pickSecretWord(): Word;
}
