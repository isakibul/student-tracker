import { NextFunction, Request, Response } from "express";

const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();
  const originalEnd = res.end.bind(res);

  res.end = ((...args: Parameters<Response["end"]>) => {
    const duration = Date.now() - start;
    if (!res.headersSent) {
      res.setHeader("X-Response-Time", `${duration}ms`);
    }
    return originalEnd(...args);
  }) as Response["end"];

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
