export class InvalidWordError extends Error {
  constructor(word: string) {
    super(`"${word}" is not a valid 5-letter word`);
    this.name = "InvalidWordError";
  }
}

export class InvalidWordLengthError extends Error {
  constructor(word: string) {
    super(`"${word}" does not have 5 letters`);
    this.name = "InvalidWordLengthError";
  }
}

export class GameAlreadyFinishedError extends Error {
  constructor() {
    super("The game is already finished");
    this.name = "GameAlreadyFinishedError";
  }
}
export class WordNotInDictionaryError extends Error {
  constructor(word: string) {
    super(`"${word}" is not in the dictionary`);
    this.name = "WordNotInDictionaryError";
  }
}

export class WordNotFoundError extends Error {
  constructor() {
    super("No word found");
    this.name = "WordNotFoundError";
  }
}
