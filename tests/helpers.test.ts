import { Request, Response } from "express";
import { describe, expect, it, vi } from "vitest";
import { getRemainingMinutes } from "../utils/attendance";
import asyncHandler from "../utils/asyncHandler";
import requestIdMiddleware from "../middleware/requestId";

describe("getRemainingMinutes", () => {
  it("returns remaining minutes rounded up", () => {
    const createdAt = new Date("2024-04-01T10:00:00Z");
    const now = new Date("2024-04-01T10:02:30Z");
    expect(getRemainingMinutes(createdAt, 5, now)).toBe(3);
  });

  it("returns 0 when expired", () => {
    const createdAt = new Date("2024-04-01T10:00:00Z");
    const now = new Date("2024-04-01T10:10:00Z");
    expect(getRemainingMinutes(createdAt, 5, now)).toBe(0);
  });
});

describe("asyncHandler", () => {
  it("forwards rejected promises to next", async () => {
    const boom = new Error("boom");
    const next = vi.fn();
    const handler = asyncHandler(async () => {
      throw boom;
    });

    handler({} as Request, {} as Response, next);
    await new Promise((r) => setTimeout(r, 0));
    expect(next).toHaveBeenCalledWith(boom);
  });
});

describe("requestIdMiddleware", () => {
  it("preserves incoming X-Request-Id header", () => {
    const req = { headers: { "x-request-id": "req-123" } } as unknown as Request;
    const res = { setHeader: vi.fn() } as unknown as Response;
    const next = vi.fn();

    requestIdMiddleware(req, res, next);
    expect(req.requestId).toBe("req-123");
    expect(res.setHeader).toHaveBeenCalledWith("X-Request-Id", "req-123");
    expect(next).toHaveBeenCalledTimes(1);
  });
});

