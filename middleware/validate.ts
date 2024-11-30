import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";

type RequestPart = "body" | "query" | "params";

const validate = (schema: ZodType, target: RequestPart = "body") => {
  return (req: Request, res: Response, next: NextFunction): Response | void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));
      return res.status(400).json({
        message: "Validation failed",
        errors: details,
      });
    }

    if (target === "body") {
      req.body = result.data;
    }

    next();
  };
};

export default validate;

