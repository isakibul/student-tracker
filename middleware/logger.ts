import { NextFunction, Request, Response } from "express";

const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const reqId = req.requestId ? ` [${req.requestId}]` : "";
    console.log(
      `[${new Date().toISOString()}]${reqId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    );
  });

  next();
};

export default requestLogger;
