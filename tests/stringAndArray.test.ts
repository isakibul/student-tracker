import { describe, expect, it } from "vitest";
import {
  capitalizeWords,
  isNonEmptyString,
  slugify,
  truncate,
} from "../utils/string";
import { chunkArray, uniqueArray } from "../utils/array";

describe("string utilities", () => {
  it("slugifies text cleanly", () => {
    expect(slugify("  Hello, World! 2024  ")).toBe("hello-world-2024");
  });

  it("truncates long strings with ellipsis", () => {
    expect(truncate("Student Tracker API", 7)).toBe("Student...");
    expect(truncate("Short", 10)).toBe("Short");
  });

  it("capitalizes each word", () => {
    expect(capitalizeWords("  john   DOE ")).toBe("John Doe");
  });

  it("checks non-empty strings", () => {
    expect(isNonEmptyString("ok")).toBe(true);
    expect(isNonEmptyString("   ")).toBe(false);
    expect(isNonEmptyString(42)).toBe(false);
  });
});

describe("array utilities", () => {
  it("removes duplicate items while preserving order", () => {
    expect(uniqueArray(["STUDENT", "ADMIN", "STUDENT"])).toEqual([
      "STUDENT",
      "ADMIN",
    ]);
  });

  it("splits arrays into fixed-size chunks", () => {
    expect(chunkArray([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunkArray([1, 2], 0)).toEqual([]);
  });
});
