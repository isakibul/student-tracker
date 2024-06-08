const AdminAttendance = require("../models/AdminAttendance");
const StudentAttendance = require("../models/StudentAttendance");
const User = require("../models/User");
const {
  calculateAttendancePercentage,
  formatAttendeesCsv,
} = require("../utils/attendance");
const error = require("../utils/error");

const getSessionReport = async (sessionId) => {
  const session = await AdminAttendance.findById(sessionId);
  if (!session) {
    throw error("Attendance session not found", 404);
  }

  const [records, totalStudents] = await Promise.all([
    StudentAttendance.find({ adminAttendance: sessionId })
      .populate("user", "-password")
      .sort({ createdAt: 1 })
      .exec(),
    User.countDocuments({ roles: "STUDENT" }),
  ]);

  const presentCount = records.length;
  const absentCount = Math.max(0, totalStudents - presentCount);

  return {
    session,
    totalStudents,
    presentCount,
    absentCount,
    attendanceRate: calculateAttendancePercentage(presentCount, totalStudents),
    attendees: records.map((rec) => ({
      student: rec.user,
      submittedAt: rec.createdAt,
    })),
  };
};

const exportSessionCsv = async (sessionId) => {
  const report = await getSessionReport(sessionId);

  const rows = report.attendees.map((entry) => ({
    studentId: entry.student ? String(entry.student._id) : "",
    name: entry.student ? entry.student.name : "",
    email: entry.student ? entry.student.email : "",
    submittedAt: entry.submittedAt.toISOString(),
  }));

  return formatAttendeesCsv(rows);
};

const getStudentAttendanceSummary = async (userId, fromDate, toDate) => {
  const dateFilter = {};
  if (fromDate) dateFilter.$gte = fromDate;
  if (toDate) dateFilter.$lte = toDate;

  const sessionQuery =
    Object.keys(dateFilter).length > 0 ? { createdAt: dateFilter } : {};

  const sessions = await AdminAttendance.find(sessionQuery).select("_id");
  const sessionIds = sessions.map((s) => s._id);

  const attendedCount = await StudentAttendance.countDocuments({
    user: userId,
    adminAttendance: { $in: sessionIds },
  });

  const totalSessions = sessionIds.length;
  const missedCount = Math.max(0, totalSessions - attendedCount);

  return {
    userId,
    totalSessions,
    attendedCount,
    missedCount,
    attendancePercentage: calculateAttendancePercentage(
      attendedCount,
      totalSessions
    ),
  };
};

module.exports = {
  getSessionReport,
  exportSessionCsv,
  getStudentAttendanceSummary,
};
