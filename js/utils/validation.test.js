import { expect, describe, it } from "vitest";
import { validateEmail } from "./validation";
import { validatePassword, validateForm } from "./validation";

describe("Module | Validation ", () => {
  const invalidEmailAddress = "invalidEmail@gmail.com";
  const invalidPassword = "1234567";
  const validEmailAddress = "student@noroff.no";
  const validPassword = "Pa55W0rd1!123456789";
  const emailValidationMessage = "Please enter a valid Noroff email address";
  const passwordValidationMessage = "Password must be at least 8 characters";

  describe("validateEmail", () => {
    // Test 1: Make sure student emails work
    it("returns true for valid student Noroff email", () => {
      const result = validateEmail(validEmailAddress);
      expect(result).toBe(true);
    });

    // Test 2: Make sure staff emails work
    it("returns true for valid Noroff staff email", () => {
      const email = "teacher@noroff.no";
      const result = validateEmail(email);
      expect(result).toBe(true);
    });

    // Test 3: Make sure other email domains are rejected
    it("returns false for non-Noroff email", () => {
      const result = validateEmail(invalidEmailAddress);
      expect(result).toBe(false);
    });

    // Test 4: Make sure invalid email formats are rejected
    it("returns false for invalid email format", () => {
      const email = "not-an-email";
      const result = validateEmail(email);
      expect(result).toBe(false);
    });
  });

  describe("validatePassword", () => {
    it.each([
      { input: validPassword, expected: true },
      { input: "12345678", expected: true },
      { input: "Pa55W0rd1!", expected: true },
      { input: invalidPassword, expected: false },
      { input: "toosmal", expected: false },
      { input: "    ", expected: false },
    ])("returns $expected for password: $input", ({ input, expected }) => {
      expect(validatePassword(input)).toBe(expected);
    });
  });

  describe("validateForm", () => {
    it.each([
      {
        // Situation 1: Everything is correct
        email: validEmailAddress,
        password: validPassword,
        expected: { isValid: true, errors: {} },
      },
      {
        // Situation 2: Everything is wrong
        email: invalidEmailAddress,
        password: invalidPassword,
        expected: {
          isValid: false,
          errors: {
            email: emailValidationMessage,
            password: passwordValidationMessage,
          },
        },
      },
      {
        // Situation 3: Email is good but password is too short
        email: validEmailAddress,
        password: invalidPassword,
        expected: {
          isValid: false,
          errors: {
            password: passwordValidationMessage,
          },
        },
      },
      {
        // Situation 4: Email is bad but password is good
        email: invalidEmailAddress,
        password: validPassword,
        expected: {
          isValid: false,
          errors: {
            email: emailValidationMessage,
          },
        },
      },
    ])(
      "validates correctly for email: $email and password: $password",
      ({ email, password, expected }) => {
        expect(validateForm(email, password)).toStrictEqual(expected);
      }
    );
  });
});
