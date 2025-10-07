import { expect, describe, it } from "vitest";
import { mutliple } from "./math";

describe("Module | Math", () => {
  const testCases = [
    {
      label: "two",
      input1: 2,
      input2: 2,
      expected: 4,
    },
    {
      label: "zero",
      input1: 2,
      input2: 0,
      expected: 0,
    },
    {
      label: "a negative number",
      input1: -2,
      input2: 2,
      expected: -4,
    },
    {
      label: "decimals",
      input1: 2.5,
      input2: 2,
      expected: 5,
    },
  ];

  describe.each(testCases)(
    "mutliples by $label",
    ({ input1, input2, expected }) => {
      const result = mutliple(input1, input2);
      const element = document.createElement("div");
      it(`returns ${expected}`, () => {
        expect(result).toBe(expected);
      });
    }
  );
});
