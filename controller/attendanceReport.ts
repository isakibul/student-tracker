import { NextFunction, Request, Response } from "express";
import * as attendanceReportService from "../service/attendanceReport";
import { formatIsoDate, parseDateRange } from "../utils/dateRange";

export const getSessionReportController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { id } = req.params as { id: string };

  try {
    const report = await attendanceReportService.getSessionReport(id);
    return res.status(200).json(report);
  } catch (e) {
    next(e);
  }
};

export const exportSessionCsvController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { id } = req.params as { id: string };

  try {
    const csv = await attendanceReportService.exportSessionCsv(id);
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="attendance-${id}-${formatIsoDate(new Date())}.csv"`
    );
    return res.status(200).send(csv);
  } catch (e) {
    next(e);
  }
};

export const getMyAttendanceSummaryController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  try {
    const { from, to } = parseDateRange(req.query.from, req.query.to);

    const summary = await attendanceReportService.getStudentAttendanceSummary(
      String(req.user._id),
      from,
      to
    );

    return res.status(200).json(summary);
  } catch (e) {
    next(e);
  }
};

