import { WordNotFoundError } from "../domain/errors.js";
import type { Dictionary, Word } from "../domain/types.js";

export class InMemoryDictionary implements Dictionary {
  constructor(private readonly words: Word[]) {}

  contains(word: Word): boolean {
    return this.words.includes(word);
  }

  pickSecretWord(): Word {
    const index = Math.floor(Math.random() * this.words.length);
    if (this.words[index] === undefined) {
      throw new WordNotFoundError();
    }
    return this.words[index];
  }
}
