import { describe, expect, it } from "vitest";
import { parsePagination } from "../utils/pagination";
import { formatIsoDate, parseDateRange } from "../utils/dateRange";

describe("parsePagination", () => {
  it("falls back to defaults for invalid inputs", () => {
    expect(parsePagination("abc", -5)).toEqual({ page: 1, limit: 20, skip: 0 });
  });

  it("clamps limit to maxLimit and computes skip", () => {
    expect(parsePagination(3, 500, 20, 100)).toEqual({
      page: 3,
      limit: 100,
      skip: 200,
    });
  });
});

describe("parseDateRange", () => {
  it("parses valid ISO date strings", () => {
    const range = parseDateRange("2024-03-01", "2024-03-31");
    expect(range.from).toBeInstanceOf(Date);
    expect(range.to).toBeInstanceOf(Date);
  });

  it("ignores invalid date strings", () => {
    expect(parseDateRange("not-a-date", "")).toEqual({});
  });

  it("formats Date as YYYY-MM-DD", () => {
    expect(formatIsoDate(new Date("2024-11-03T12:00:00Z"))).toBe("2024-11-03");
  });
});

