import { describe, it, expect } from "vitest";
import { InMemoryDictionary } from "../src/infra/InMemoryDictionary.js";
import { createWord } from "../src/domain/types.js";
import { WordNotFoundError } from "../src/domain/errors.js";

describe("InMemoryDictionary", () => {
  it("Given a word is in the dictionary, When contains is called, Then true is returned", () => {
    const dictionary = new InMemoryDictionary([createWord("LIVRE")]);
    expect(dictionary.contains(createWord("LIVRE"))).toBe(true);
  });

  it("Given a word is not in the dictionary, When contains is called, Then false is returned", () => {
    const dictionary = new InMemoryDictionary([createWord("LIVRE")]);
    expect(dictionary.contains(createWord("LIVRE"))).toBe(true);
    expect(dictionary.contains(createWord("TABLE"))).toBe(false);
  });

  it("Given pickSecretWord is called, When the dictionary is not empty, Then a word is returned", () => {
    const dictionary = new InMemoryDictionary([
      createWord("LIVRE"),
      createWord("TABLE"),
    ]);
    const word = dictionary.pickSecretWord();
    expect(word).toBeDefined();
    expect(dictionary.contains(word)).toBe(true);
  });

  it("Given the dictionary is empty, When pickSecretWord is called, Then WordNotFoundError is thrown", () => {
    const dictionary = new InMemoryDictionary([]);
    expect(() => dictionary.pickSecretWord()).toThrow(WordNotFoundError);
  });

  it("Given a word in uppercase in the dictionary, When the same word is searched for in lowercase, Then contains returns true", () => {
    const dictionary = new InMemoryDictionary([createWord("LIVRE")]);
    expect(dictionary.contains(createWord("livre"))).toBe(true);
  });
});
