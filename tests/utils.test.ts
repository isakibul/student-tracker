import { describe, expect, it } from "vitest";
import error from "../utils/error";
import {
  calculateAttendancePercentage,
  formatAttendeesCsv,
  isAttendanceExpired,
} from "../utils/attendance";

describe("error utility", () => {
  it("creates an error with default message and status 500", () => {
    const err = error();
    expect(err).toBeInstanceOf(Error);
    expect(err.message).toBe("Something went wrong");
    expect(err.status).toBe(500);
  });

  it("creates an error with custom message and status", () => {
    const err = error("Not found", 404);
    expect(err.message).toBe("Not found");
    expect(err.status).toBe(404);
  });
});

describe("attendance utilities", () => {
  it("detects expired and active attendance sessions", () => {
    const createdAt = new Date("2024-04-01T10:00:00Z");
    const activeNow = new Date("2024-04-01T10:04:00Z");
    const expiredNow = new Date("2024-04-01T10:06:00Z");

    expect(isAttendanceExpired(createdAt, 5, activeNow)).toBe(false);
    expect(isAttendanceExpired(createdAt, 5, expiredNow)).toBe(true);
  });

  it("calculates attendance percentage safely", () => {
    expect(calculateAttendancePercentage(0, 0)).toBe(0);
    expect(calculateAttendancePercentage(3, 4)).toBe(75);
    expect(calculateAttendancePercentage(2, 3)).toBe(66.67);
  });

  it("formats attendee rows into escaped CSV", () => {
    const csv = formatAttendeesCsv([
      {
        studentId: "123",
        name: 'Doe, "Jane"',
        email: "jane@example.com",
        submittedAt: "2024-04-01T10:02:00.000Z",
      },
    ]);

    expect(csv).toBe(
      'studentId,name,email,submittedAt\n123,"Doe, ""Jane""",jane@example.com,2024-04-01T10:02:00.000Z'
    );
  });
});

