import AdminAttendance from "../models/AdminAttendance";
import StudentAttendance, {
  IStudentAttendance,
} from "../models/StudentAttendance";
import { isAttendanceExpired } from "../utils/attendance";
import error from "../utils/error";
import { calculateTotalPages, parsePagination } from "../utils/pagination";

export const markStudentAttendance = async (
  userId: string,
  adminAttendanceId: string
): Promise<IStudentAttendance> => {
  const session = await AdminAttendance.findById(adminAttendanceId);
  if (!session) {
    throw error("Attendance session not found", 404);
  }

  if (session.status !== "RUNNING") {
    throw error("Attendance session is already completed", 400);
  }

  if (isAttendanceExpired(session.createdAt, session.timeLimit)) {
    session.status = "COMPLETED";
    await session.save();
    throw error("Attendance session has expired", 400);
  }

  const existing = await StudentAttendance.findOne({
    user: userId,
    adminAttendance: adminAttendanceId,
  });

  if (existing) {
    throw error("Attendance already submitted for this session", 409);
  }

  const record = new StudentAttendance({
    user: userId,
    adminAttendance: adminAttendanceId,
  });

  return record.save();
};

export const getMyAttendanceHistory = async (
  userId: string,
  rawPage = 1,
  rawLimit = 20
) => {
  const { page, limit, skip } = parsePagination(rawPage, rawLimit);

  const [items, total] = await Promise.all([
    StudentAttendance.find({ user: userId })
      .populate("adminAttendance")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec(),
    StudentAttendance.countDocuments({ user: userId }),
  ]);

  return {
    items,
    total,
    page,
    limit,
    totalPages: calculateTotalPages(total, limit),
  };
};
