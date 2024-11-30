import { NextFunction, Request, Response } from "express";
import { Types } from "mongoose";

const validateObjectId = (paramName = "id") => {
  return (req: Request, res: Response, next: NextFunction): Response | void => {
    const value = req.params[paramName];

    if (typeof value !== "string" || !Types.ObjectId.isValid(value)) {
      return res.status(400).json({ message: `Invalid ${paramName} format` });
    }

    next();
  };
};

export default validateObjectId;

