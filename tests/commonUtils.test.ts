import { describe, expect, it } from "vitest";
import {
  escapeRegex,
  normalizeEmail,
  sanitizeQueryString,
} from "../utils/sanitize";
import { safeJsonParse } from "../utils/json";
import { maskEmail } from "../utils/mask";
import { formatDuration } from "../utils/duration";
import { pickFields } from "../utils/pick";

describe("common utilities", () => {
  it("sanitizes query strings and normalizes emails", () => {
    expect(sanitizeQueryString("  hello  ")).toBe("hello");
    expect(sanitizeQueryString("   ")).toBeUndefined();
    expect(sanitizeQueryString(123)).toBeUndefined();
    expect(normalizeEmail("  User@Example.COM ")).toBe("user@example.com");
    expect(escapeRegex("a+b*(c)?")).toBe("a\\+b\\*\\(c\\)\\?");
  });

  it("parses JSON safely with fallback", () => {
    expect(safeJsonParse('{"a":1}')).toEqual({ a: 1 });
    expect(safeJsonParse("invalid", { ok: false })).toEqual({ ok: false });
  });

  it("masks email addresses", () => {
    expect(maskEmail("sakibul@example.com")).toBe("sa***@example.com");
    expect(maskEmail("invalid")).toBe("***");
  });

  it("formats durations cleanly", () => {
    expect(formatDuration(45)).toBe("45s");
    expect(formatDuration(125)).toBe("2m 5s");
    expect(formatDuration(3665)).toBe("1h 1m 5s");
  });

  it("picks only allowed keys", () => {
    expect(pickFields({ a: 1, b: 2, c: 3 }, ["a", "c"])).toEqual({ a: 1, c: 3 });
  });
});
