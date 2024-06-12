const adminAttendanceService = require("../service/adminAttendance");
const studentAttendanceService = require("../service/studentAttendance");
const error = require("../utils/error");

const submitAttendanceController = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  const { id } = req.params;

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

const getStudentAttendanceStatusController = async (_req, res, next) => {
  try {
    const running = await adminAttendanceService.getRunningAttendance();
    if (!running) {
      throw error("No running attendance session", 404);
    }
    return res.status(200).json(running);
  } catch (e) {
    next(e);
  }
};

const getMyAttendanceHistoryController = async (req, res, next) => {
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

module.exports = {
  submitAttendanceController,
  getStudentAttendanceStatusController,
  getMyAttendanceHistoryController,
};
