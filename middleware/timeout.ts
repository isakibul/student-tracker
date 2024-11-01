import { NextFunction, Request, Response } from "express";

const createTimeoutMiddleware = (timeoutMs = 30000) => {
  return (_req: Request, res: Response, next: NextFunction): void => {
    const timer = setTimeout(() => {
      if (!res.headersSent) {
        res.status(503).json({ message: "Request timed out" });
      }
    }, timeoutMs);

    res.on("finish", () => clearTimeout(timer));
    res.on("close", () => clearTimeout(timer));
    next();
  };
};

export default createTimeoutMiddleware;
