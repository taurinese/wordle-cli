import { describe, it, expect } from "vitest";
import {
  InvalidWordError,
  InvalidWordLengthError,
} from "../src/domain/errors.js";
import { createWord } from "../src/domain/types.js";

describe("createWord", () => {
  it("Given a word, When createWord is called, Then the word is returned as a string", () => {
    const word = createWord("LIVRE");
    expect(word).toBe("LIVRE");
  });

  it("Given a lowercase word, When createWord is called, Then the word is normalized to uppercase", () => {
    const word = createWord("livre");
    expect(word).toBe("LIVRE");
  });

  it("Given a word with spaces around it, When createWord is called, Then the word is trimmed", () => {
    const word = createWord(" LIVRE ");
    expect(word).toBe("LIVRE");
  });

  it("Given a word with invalid length, When createWord is called, Then an InvalidWordLengthError is thrown", () => {
    expect(() => createWord("TEST")).toThrow(InvalidWordLengthError);
    expect(() => createWord("TESTEST")).toThrow(InvalidWordLengthError);
  });

  it("Given a word with non-alphabetic characters, When createWord is called, Then an InvalidWordError is thrown", () => {
    expect(() => createWord("12345")).toThrow(InvalidWordError);
    expect(() => createWord("L1VRE")).toThrow(InvalidWordError);
  });
});
