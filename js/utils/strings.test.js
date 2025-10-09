import {
  expect,
  describe,
  it,
  beforeEach,
  afterAll,
  afterEach,
  beforeAll,
} from "vitest";
import { capitalizeFirstLetter, greet, reverseString } from "./strings";

describe("Module | Strings", () => {
  describe("greet | The result ", () => {
    it("matches exactly", () => {
      const result = greet("Monde");
      expect(result).toBe("Hello, Monde!");
    });

    it("contains the name", () => {
      const result = greet("Wojciech");
      expect(result).toContain("Wojciech");
    });

    it("does not match a wrong message", () => {
      const result = greet("");
      expect(result).not.toBe("Hello, Monde!");
    });
  });

  describe("reverseString", () => {
    const testCases = [
      {
        label: "A normal word like 'hello'",
        input: "hello",
        expected: "olleh",
      },
      { label: "An empty string", input: "", expected: "" },
      {
        label: "A single character",
        input: "h",
        expected: "h",
      },
      {
        label: "A string with spaces or punctuation",
        input: "Hello, Monde!",
        expected: "!ednoM ,olleH",
      },
    ];

    it.each(testCases)("$label", ({ input, expected }) => {
      expect(reverseString(input)).toBe(expected);
    });
  });

  describe("Capitalisation", () => {
    const testCases = [
      {
        label: "A lowercase word",
        input: "hello",
        expected: "Hello",
      },
      {
        label: "A word already capitalised",
        input: "Jente",
        expected: "Jente",
      },
      { label: "An empty string", input: "", expected: "" },
      {
        label: "A single character",
        input: "h",
        expected: "H",
      },
      {
        label: "A string starting with a space",
        input: " hello, Monde!",
        expected: " hello, Monde!",
      },
    ];

    it.each(testCases)("$label", ({ input, expected }) => {
      expect(capitalizeFirstLetter(input)).toBe(expected);
    });
  });
});
