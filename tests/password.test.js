import { describe, expect, it } from "vitest";
import { checkPasswordStrength } from "../utils/password";

describe("checkPasswordStrength", () => {
  it("accepts a strong password", () => {
    const result = checkPasswordStrength("StrongPass1");
    expect(result.valid).toBe(true);
    expect(result.score).toBe(4);
    expect(result.feedback).toEqual([]);
  });

  it("reports missing requirements for weak passwords", () => {
    const result = checkPasswordStrength("weak");
    expect(result.valid).toBe(false);
    expect(result.score).toBe(1);
    expect(result.feedback.length).toBe(3);
  });

  it("rejects non-string input", () => {
    const result = checkPasswordStrength(null);
    expect(result.valid).toBe(false);
    expect(result.score).toBe(0);
  });
});
