import { NextFunction, Request, Response } from "express";
import env from "../config/env";
import { AppError } from "../utils/error";

interface MongoDuplicateError extends AppError {
  code?: number;
  keyValue?: Record<string, unknown>;
}

const errorHandler = (
  err: MongoDuplicateError,
  req: Request,
  res: Response,
  _next: NextFunction
): Response => {
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid resource identifier" });
  }

  if (err.code === 11000) {
    const field = err.keyValue ? Object.keys(err.keyValue).join(", ") : "field";
    return res.status(409).json({ message: `Duplicate value for ${field}` });
  }

  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  const status = err.status ? err.status : 500;
  const message = err.message ? err.message : "Server error occurred";
  return res.status(status).json({
    message,
    path: req.originalUrl,
    requestId: req.requestId,
    timestamp: new Date().toISOString(),
    ...(env.nodeEnv !== "production" && err.stack ? { stack: err.stack } : {}),
  });
};

export default errorHandler;
