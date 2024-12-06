import crypto from "crypto";
import { NextFunction, Request, RequestHandler, Response } from "express";

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
    }
  }
}

export const createRequestIdMiddleware = (
  headerName = "X-Request-Id"
): RequestHandler => {
  const lowerHeader = headerName.toLowerCase();

  return (req: Request, res: Response, next: NextFunction): void => {
    const incoming = req.headers[lowerHeader];
    const id =
      typeof incoming === "string" && incoming.trim()
        ? incoming.trim()
        : crypto.randomUUID();

    req.requestId = id;
    res.setHeader(headerName, id);
    next();
  };
};

const requestIdMiddleware = createRequestIdMiddleware();

export default requestIdMiddleware;
