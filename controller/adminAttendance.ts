import { NextFunction, Request, Response } from "express";
import * as adminAttendanceService from "../service/adminAttendance";
import { formatSessionSummary } from "../utils/attendance";
import error from "../utils/error";

export const enableAttendanceController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  try {
    const { timeLimit, title, notes } = req.body as {
      timeLimit?: number;
      title?: string;
      notes?: string;
    };
    const session = await adminAttendanceService.enableAttendance({
      timeLimit,
      title,
      notes,
    });
    return res
      .status(201)
      .json({ message: "Attendance session enabled", session });
  } catch (e) {
    next(e);
  }
};

export const disableAttendanceController = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  try {
    const session = await adminAttendanceService.disableAttendance();
    return res
      .status(200)
      .json({ message: "Attendance session disabled", session });
  } catch (e) {
    next(e);
  }
};

export const getAttendanceStatusController = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  try {
    const running = await adminAttendanceService.getRunningAttendance();
    if (!running) {
      throw error("No running attendance session", 404);
    }
    return res.status(200).json(formatSessionSummary(running));
  } catch (e) {
    next(e);
  }
};

export const listAttendanceSessionsController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  try {
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 20;
    const sessions = await adminAttendanceService.listAttendanceSessions(
      page,
      limit
    );
    return res.status(200).json(sessions);
  } catch (e) {
    next(e);
  }
};
