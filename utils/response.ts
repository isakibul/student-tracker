import { Response } from "express";

export const sendSuccess = <T>(
  res: Response,
  data: T,
  message = "Success",
  statusCode = 200
): Response => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const sendError = (
  res: Response,
  message = "Something went wrong",
  statusCode = 500,
  errors?: unknown
): Response => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
  });
};

export const sendPaginated = <T extends Record<string, unknown>>(
  res: Response,
  paginatedResult: T,
  message = "Success"
): Response => {
  return res.status(200).json({
    success: true,
    message,
    ...paginatedResult,
  });
};
