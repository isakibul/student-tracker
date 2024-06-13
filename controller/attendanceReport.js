const attendanceReportService = require("../service/attendanceReport");
const { parseDateRange } = require("../utils/dateRange");

const getSessionReportController = async (req, res, next) => {
  const { id } = req.params;

  try {
    const report = await attendanceReportService.getSessionReport(id);
    return res.status(200).json(report);
  } catch (e) {
    next(e);
  }
};

const exportSessionCsvController = async (req, res, next) => {
  const { id } = req.params;

  try {
    const csv = await attendanceReportService.exportSessionCsv(id);
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="attendance-${id}.csv"`
    );
    return res.status(200).send(csv);
  } catch (e) {
    next(e);
  }
};

const getMyAttendanceSummaryController = async (req, res, next) => {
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

module.exports = {
  getSessionReportController,
  exportSessionCsvController,
  getMyAttendanceSummaryController,
};
