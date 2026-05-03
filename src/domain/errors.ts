class InvalidWordError extends Error {
  constructor(word: string) {
    super(`"${word}" is not a valid 5-letter word`);
    this.name = "InvalidWordError";
  }
}

class GameAlreadyOverError extends Error {
  constructor() {
    super("The game is already over");
    this.name = "GameAlreadyOverError";
  }
}
