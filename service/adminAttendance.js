const AdminAttendance = require("../models/AdminAttendance");
const { isAttendanceExpired } = require("../utils/attendance");
const error = require("../utils/error");
const { parsePagination, calculateTotalPages } = require("../utils/pagination");

const getRunningAttendance = async () => {
  const running = await AdminAttendance.findOne({ status: "RUNNING" });
  if (!running) {
    return null;
  }

  if (isAttendanceExpired(running.createdAt, running.timeLimit)) {
    running.status = "COMPLETED";
    await running.save();
    return null;
  }

  return running;
};

const enableAttendance = async (input = {}) => {
  const { timeLimit = 5, title, notes } = input;
  const running = await getRunningAttendance();
  if (running) {
    throw error("An attendance session is already running", 400);
  }

  const attendance = new AdminAttendance({ timeLimit, title, notes });
  return attendance.save();
};

const disableAttendance = async () => {
  const running = await getRunningAttendance();
  if (!running) {
    throw error("No running attendance session found", 404);
  }

  running.status = "COMPLETED";
  return running.save();
};

const listAttendanceSessions = async (rawPage = 1, rawLimit = 20) => {
  const { page, limit, skip } = parsePagination(rawPage, rawLimit);

  const [items, total] = await Promise.all([
    AdminAttendance.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec(),
    AdminAttendance.countDocuments(),
  ]);

  return {
    items,
    total,
    page,
    limit,
    totalPages: calculateTotalPages(total, limit),
  };
};

module.exports = {
  enableAttendance,
  getRunningAttendance,
  disableAttendance,
  listAttendanceSessions,
};
