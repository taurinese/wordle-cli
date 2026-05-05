import { describe, expect, it } from "vitest";
import { createWord } from "../src/domain/types.js";
import { Game } from "../src/domain/Game.js";
import {
  GameAlreadyFinishedError,
  WordNotInDictionaryError,
} from "../src/domain/errors.js";
import type { Dictionary, Word } from "../src/domain/types.js";

function createFakeDictionary(
  secret: Word,
  options: { contains?: boolean } = {},
): Dictionary {
  return {
    contains: () => options.contains ?? true,
    pickSecretWord: () => secret,
  };
}

describe("Game", () => {
  describe("status", () => {
    it("Given a correct guess, When player plays, Then the game is won", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret));

      const result = game.play(secret);

      expect(result.status).toBe("WON");
    });
    it("Given an incorrect guess, When player plays, Then the game is in progress", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret));

      const result = game.play(createWord("TABLE"));

      expect(result.status).toBe("IN_PROGRESS");
    });

    it("Given an incorrect guess, When player plays and reach max attempts, Then the game is lost ", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret));

      let result;
      for (let i = 0; i <= 5; i++) {
        result = game.play(createWord("TABLE"));
      }

      expect(result?.status).toBe("LOST");
    });

    it("Given a game, When player finds the secret word on his 6th attempts, Then the game is won", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret));

      for (let i = 0; i < 5; i++) {
        game.play(createWord("TABLE"));
      }

      const lastAttempt = game.play(secret);
      expect(lastAttempt.status).toBe("WON");
      expect(lastAttempt.attemptNumber).toBe(Game.MAX_ATTEMPTS);
    });
  });

  describe("feedback", () => {
    it("Given an incorrect guess, When player plays, Then the feedback is updated", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret));

      const result = game.play(createWord("TABLE"));

      expect(result.feedback).toHaveLength(5);
      expect(result.feedback).toEqual([
        "ABSENT",
        "ABSENT",
        "ABSENT",
        "MISPLACED",
        "CORRECT",
      ]);
    });

    it("Given a correct guess, When player plays, Then all letters are correct", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret));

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
      const game = new Game(createFakeDictionary(secret));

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
  });

  describe("errors", () => {
    it("Given a word not in dictionary, When player plays, Then a WordNotInDictionaryError is thrown", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret, { contains: false }));

      expect(() => game.play(createWord("TABLE"))).toThrow(
        WordNotInDictionaryError,
      );
    });

    it("Given a won game, When player plays again, Then a GameAlreadyFinishedError is thrown", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret));

      game.play(secret);

      expect(() => game.play(secret)).toThrow(GameAlreadyFinishedError);
    });

    it("Given a lost game, When player plays again, Then a GameAlreadyFinishedError is thrown", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret));

      for (let i = 0; i < Game.MAX_ATTEMPTS; i++) {
        game.play(createWord("TABLE"));
      }

      expect(() => game.play(secret)).toThrow(GameAlreadyFinishedError);
    });
  });

  describe("attempts", () => {
    it("Given a word that is not in the dictionary, When play is called, Then it does not add an attempt", () => {
      const secret = createWord("LIVRE");
      const game = new Game(createFakeDictionary(secret, { contains: false }));

      expect(() => game.play(createWord("TABLE"))).toThrow(
        WordNotInDictionaryError,
      );
      expect(game.attempts).toBe(0);
    });
  });
});
