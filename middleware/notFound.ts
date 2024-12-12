import { Request, Response } from "express";

const notFoundHandler = (req: Request, res: Response): Response => {
  return res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    timestamp: new Date().toISOString(),
  });
};

export default notFoundHandler;
