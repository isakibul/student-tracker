import { NextFunction, Request, Response } from "express";
import * as adminAttendanceService from "../service/adminAttendance";
import * as studentAttendanceService from "../service/studentAttendance";
import { formatSessionSummary } from "../utils/attendance";
import error from "../utils/error";

export const submitAttendanceController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  const { id } = req.params as { id: string };

  try {
    const record = await studentAttendanceService.markStudentAttendance(
      String(req.user._id),
      id
    );
    return res.status(201).json({
      message: "Attendance marked successfully",
      attendance: record,
    });
  } catch (e) {
    next(e);
  }
};

export const getStudentAttendanceStatusController = async (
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

export const getMyAttendanceHistoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  try {
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 20;
    const history = await studentAttendanceService.getMyAttendanceHistory(
      String(req.user._id),
      page,
      limit
    );
    return res.status(200).json(history);
  } catch (e) {
    next(e);
  }
};

