import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import authorize from "../middleware/authorize";
import errorHandler from "../middleware/errorHandler";
import validate from "../middleware/validate";

const createMockResponse = () => ({
  status: vi.fn().mockReturnThis(),
  json: vi.fn().mockReturnThis(),
});

describe("authorize middleware", () => {
  it("returns 401 when req.user is missing", () => {
    const req = {};
    const res = createMockResponse();
    const next = vi.fn();

    authorize("ADMIN")(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it("returns 403 when user lacks required role", () => {
    const req = { user: { roles: ["STUDENT"] } };
    const res = createMockResponse();
    const next = vi.fn();

    authorize("ADMIN")(req, res, next);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  it("calls next when user has required role", () => {
    const req = { user: { roles: ["ADMIN"] } };
    const res = createMockResponse();
    const next = vi.fn();

    authorize("ADMIN")(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });
});

describe("validate middleware", () => {
  const schema = z.object({ name: z.string().min(3) });

  it("returns 400 on invalid body", () => {
    const req = { body: { name: "a" } };
    const res = createMockResponse();
    const next = vi.fn();

    validate(schema)(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it("calls next on valid body", () => {
    const req = { body: { name: "Alice" } };
    const res = createMockResponse();
    const next = vi.fn();

    validate(schema)(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });
});

describe("errorHandler middleware", () => {
  it("maps duplicate key error 11000 to 409", () => {
    const req = {};
    const res = createMockResponse();
    const next = vi.fn();

    errorHandler(
      { name: "MongoServerError", message: "dup", code: 11000, keyValue: { email: "a@b.com" } },
      req,
      res,
      next
    );

    expect(res.status).toHaveBeenCalledWith(409);
  });
});
