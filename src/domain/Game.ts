import {
  GameAlreadyFinishedError,
  WordNotInDictionaryError,
} from "./errors.js";
import type { Dictionary, GameStatus, GuessResult, Word } from "./types.js";

export class Game {
  public static readonly MAX_ATTEMPTS = 6;
  private _dictionary: Dictionary;
  private _status: GameStatus;
  public get status(): GameStatus {
    return this._status;
  }
  private _secretWord: Word;
  public get revealedSecretWord(): Word | undefined {
    if (this._status !== "LOST") {
      return undefined;
    }
    return this._secretWord;
  }
  private _attempts: number;
  public get attempts(): number {
    return this._attempts;
  }

  constructor(dictionary: Dictionary) {
    this._dictionary = dictionary;
    this._status = "IN_PROGRESS";
    this._attempts = 0;
    this._secretWord = dictionary.pickSecretWord();
  }

  play(word: Word): GuessResult {
    if (this._status !== "IN_PROGRESS") {
      throw new GameAlreadyFinishedError();
    }

    if (!this._dictionary.contains(word)) {
      throw new WordNotInDictionaryError(word);
    }
    this._attempts++;
    if (word.trim().toUpperCase() === this._secretWord.trim().toUpperCase()) {
      this._status = "WON";
    } else if (this._attempts >= Game.MAX_ATTEMPTS) {
      this._status = "LOST";
    } else {
      this._status = "IN_PROGRESS";
    }
    const feedback = this.evaluateGuess(word);
    return { feedback, status: this._status, attemptNumber: this._attempts };
  }

  private evaluateGuess(word: Word): GuessResult["feedback"] {
    const feedback: GuessResult["feedback"] = [];
    const lettersCount: Record<string, number> = {};
    // On construit le Record
    for (let i = 0; i < this._secretWord.length; i++) {
      const letter = this._secretWord.charAt(i).toUpperCase();
      lettersCount[letter] = (lettersCount[letter] || 0) + 1;
    }
    // On vérifie d'abord les lettres correctes
    for (let i = 0; i < word.length; i++) {
      const letter = word.charAt(i).toUpperCase();
      if (letter === this._secretWord.charAt(i).toUpperCase()) {
        feedback[i] = "CORRECT";
        lettersCount[letter] && lettersCount[letter]--;
      }
    }
    // On vérifie ensuite les lettres mal placées
    for (let i = 0; i < word.length; i++) {
      if (feedback[i] === undefined) {
        const letter = word.charAt(i).toUpperCase();
        if (
          this._secretWord.includes(letter) &&
          lettersCount[letter] &&
          lettersCount[letter] > 0
        ) {
          feedback[i] = "MISPLACED";
          lettersCount[letter]--;
        } else {
          feedback[i] = "ABSENT";
        }
      }
    }

    return feedback;
  }
}
