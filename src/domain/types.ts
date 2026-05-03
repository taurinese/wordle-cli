export type Word = string & { readonly _brand: "Word" };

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
