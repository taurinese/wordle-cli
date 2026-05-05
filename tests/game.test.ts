import { describe, expect, it } from "vitest";
import { createWord } from "../src/domain/types.js";
import { Game } from "../src/domain/Game.js";
import {
  GameAlreadyFinishedError,
  WordNotInDictionaryError,
} from "../src/domain/errors.js";

describe("Game", () => {
  it("Given a correct guess, When player plays, Then the game is won", () => {
    const secret = createWord("APPLE");
    const fakeDictionnary = {
      contains: () => true,
      pickSecretWord: () => secret,
    };

    const game = new Game(fakeDictionnary);

    const result = game.play(secret);

    expect(result.status).toBe("WON");
  });

  it("Given an incorrect guess, When player plays, Then the game is in progress", () => {
    const secret = createWord("APPLE");
    const fakeDictionary = {
      contains: () => true,
      pickSecretWord: () => secret,
    };
    const game = new Game(fakeDictionary);

    const result = game.play(createWord("PEARL"));

    expect(result.status).toBe("IN_PROGRESS");
  });

  it("Given an incorrect guess, When player plays and reach max attempts, Then the game is lost ", () => {
    const secret = createWord("APPLE");
    const fakeDictionary = {
      contains: () => true,
      pickSecretWord: () => secret,
    };
    const game = new Game(fakeDictionary);

    let result;
    for (let i = 0; i <= 5; i++) {
      result = game.play(createWord("PEARL"));
    }

    expect(result?.status).toBe("LOST");
  });

  it("Given an incorrect guess, When player plays, Then the feedback is updated", () => {
    const secret = createWord("APPLE");
    const fakeDictionary = {
      contains: () => true,
      pickSecretWord: () => secret,
    };
    const game = new Game(fakeDictionary);

    const result = game.play(createWord("PEARL"));

    expect(result.feedback).toHaveLength(5);
    expect(result.feedback).toEqual([
      "MISPLACED",
      "MISPLACED",
      "MISPLACED",
      "ABSENT",
      "MISPLACED",
    ]);
  });

  it("Given a correct guess, When player plays, Then all letters are correct", () => {
    const secret = createWord("APPLE");
    const fakeDictionary = {
      contains: () => true,
      pickSecretWord: () => secret,
    };
    const game = new Game(fakeDictionary);

    const result = game.play(secret);

    expect(result.status).toBe("WON");
    expect(result.feedback).toHaveLength(5);
    expect(result.feedback).toEqual([
      "CORRECT",
      "CORRECT",
      "CORRECT",
      "CORRECT",
      "CORRECT",
    ]);
  });

  it("Given repeated letters in guess, When secret has fewer occurences, Then extra letters are ABSENT", () => {
    const secret = createWord("LIVRE");
    const fakeDictionary = {
      contains: () => true,
      pickSecretWord: () => secret,
    };
    const game = new Game(fakeDictionary);

    const result = game.play(createWord("RAMER"));

    expect(result.feedback).toHaveLength(5);
    expect(result.feedback).toEqual([
      "MISPLACED",
      "ABSENT",
      "ABSENT",
      "MISPLACED",
      "ABSENT",
    ]);
  });

  it("Given a word not in dictionary, When player plays, Then a WordNotInDictionaryError is thrown", () => {
    const secret = createWord("APPLE");
    const fakeDictionary = {
      contains: () => false,
      pickSecretWord: () => createWord("PEARL"),
    };
    const game = new Game(fakeDictionary);

    expect(() => game.play(createWord("PEARL"))).toThrow(
      WordNotInDictionaryError,
    );
  });

  it("Given a won game, When player plays again, Then a GameAlreadyFinishedError is thrown", () => {
    const secret = createWord("APPLE");
    const fakeDictionary = {
      contains: () => true,
      pickSecretWord: () => secret,
    };
    const game = new Game(fakeDictionary);

    game.play(secret);

    expect(() => game.play(secret)).toThrow(GameAlreadyFinishedError);
  });

  it("Given a lost game, When player plays again, Then a GameAlreadyFinishedError is thrown", () => {
    const secret = createWord("APPLE");
    const fakeDictionary = {
      contains: () => true,
      pickSecretWord: () => secret,
    };
    const game = new Game(fakeDictionary);

    for (let i = 0; i < 6; i++) {
      game.play(createWord("PEARL"));
    }

    expect(() => game.play(secret)).toThrow(GameAlreadyFinishedError);
  });

  it("Given a game, When player finds the secret word on his 6th attempts, Then the game is won", () => {
    const secret = createWord("APPLE");
    const fakeDictionary = {
      contains: () => true,
      pickSecretWord: () => secret,
    };
    const game = new Game(fakeDictionary);

    for (let i = 0; i < 5; i++) {
      game.play(createWord("PEARL"));
    }

    const lastAttempt = game.play(secret);
    expect(lastAttempt.status).toBe("WON");
    expect(lastAttempt.attemptNumber).toBe(6);
  });
});
