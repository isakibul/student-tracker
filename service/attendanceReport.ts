import AdminAttendance from "../models/AdminAttendance";
import StudentAttendance from "../models/StudentAttendance";
import User, { IUser } from "../models/User";
import {
  calculateAttendancePercentage,
  CsvAttendeeRow,
  formatAttendeesCsv,
} from "../utils/attendance";
import error from "../utils/error";

export const getSessionReport = async (sessionId: string) => {
  const session = await AdminAttendance.findById(sessionId);
  if (!session) {
    throw error("Attendance session not found", 404);
  }

  const [records, totalStudents] = await Promise.all([
    StudentAttendance.find({ adminAttendance: sessionId })
      .populate<{ user: IUser }>("user", "-password")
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

export const exportSessionCsv = async (sessionId: string): Promise<string> => {
  const report = await getSessionReport(sessionId);

  const rows: CsvAttendeeRow[] = report.attendees.map((entry) => ({
    studentId: entry.student ? String(entry.student._id) : "",
    name: entry.student ? entry.student.name : "",
    email: entry.student ? entry.student.email : "",
    submittedAt: entry.submittedAt.toISOString(),
  }));

  return formatAttendeesCsv(rows);
};

export const getStudentAttendanceSummary = async (
  userId: string,
  fromDate?: Date,
  toDate?: Date
) => {
  const dateFilter: Record<string, Date> = {};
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

