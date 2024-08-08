const adminAttendanceService = require("../service/adminAttendance");
const { formatSessionSummary } = require("../utils/attendance");
const error = require("../utils/error");

const enableAttendanceController = async (req, res, next) => {
  try {
    const { timeLimit, title, notes } = req.body;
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

const disableAttendanceController = async (_req, res, next) => {
  try {
    const session = await adminAttendanceService.disableAttendance();
    return res
      .status(200)
      .json({ message: "Attendance session disabled", session });
  } catch (e) {
    next(e);
  }
};

const getAttendanceStatusController = async (_req, res, next) => {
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

const listAttendanceSessionsController = async (req, res, next) => {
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

module.exports = {
  enableAttendanceController,
  disableAttendanceController,
  getAttendanceStatusController,
  listAttendanceSessionsController,
};
