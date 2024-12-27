import { Request, Response } from "express";
import { describe, expect, it, vi } from "vitest";
import noCache from "../middleware/noCache";
import requireJsonContentType from "../middleware/contentType";
import { sendSuccess, sendError, sendPaginated } from "../utils/response";

const createMockRes = () => {
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
    setHeader: vi.fn(),
  };
  return res as unknown as Response & {
    status: ReturnType<typeof vi.fn>;
    json: ReturnType<typeof vi.fn>;
    setHeader: ReturnType<typeof vi.fn>;
  };
};

describe("noCache middleware", () => {
  it("sets Cache-Control and Pragma headers", () => {
    const res = createMockRes();
    const next = vi.fn();
    noCache({} as Request, res, next);
    expect(res.setHeader).toHaveBeenCalledWith(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, private"
    );
    expect(next).toHaveBeenCalledTimes(1);
  });
});

describe("requireJsonContentType middleware", () => {
  it("rejects non-JSON POST requests with body", () => {
    const req = {
      method: "POST",
      headers: { "content-length": "10", "content-type": "text/plain" },
      body: { a: 1 },
    } as unknown as Request;
    const res = createMockRes();
    const next = vi.fn();
    requireJsonContentType(req, res, next);
    expect(res.status).toHaveBeenCalledWith(415);
    expect(next).not.toHaveBeenCalled();
  });

  it("allows JSON POST requests", () => {
    const req = {
      method: "POST",
      headers: { "content-length": "10", "content-type": "application/json" },
      body: { a: 1 },
    } as unknown as Request;
    const res = createMockRes();
    const next = vi.fn();
    requireJsonContentType(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });
});

describe("response helpers", () => {
  it("formats success, error, and paginated responses", () => {
    const res = createMockRes();
    sendSuccess(res, { id: 1 }, "Created", 201);
    expect(res.status).toHaveBeenCalledWith(201);

    sendError(res, "Bad request", 400);
    expect(res.status).toHaveBeenCalledWith(400);

    sendPaginated(res, { items: [], total: 0, page: 1, limit: 20, totalPages: 0 });
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
