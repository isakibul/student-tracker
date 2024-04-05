import AdminAttendance, { IAdminAttendance } from "../models/AdminAttendance";
import { isAttendanceExpired } from "../utils/attendance";
import error from "../utils/error";

export interface EnableAttendanceInput {
  timeLimit?: number;
  title?: string;
  notes?: string;
}

export const enableAttendance = async (
  input: EnableAttendanceInput = {}
): Promise<IAdminAttendance> => {
  const { timeLimit = 5, title, notes } = input;
  const running = await AdminAttendance.findOne({ status: "RUNNING" });
  if (running) {
    throw error("An attendance session is already running", 400);
  }

  const attendance = new AdminAttendance({ timeLimit, title, notes });
  return attendance.save();
};

export const getRunningAttendance = async (): Promise<IAdminAttendance | null> => {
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

export const disableAttendance = async (): Promise<IAdminAttendance> => {
  const running = await getRunningAttendance();
  if (!running) {
    throw error("No running attendance session found", 404);
  }

  running.status = "COMPLETED";
  return running.save();
};

export const listAttendanceSessions = async (page = 1, limit = 20) => {
  const safePage = Math.max(1, page);
  const safeLimit = Math.min(100, Math.max(1, limit));
  const skip = (safePage - 1) * safeLimit;

  const [items, total] = await Promise.all([
    AdminAttendance.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(safeLimit)
      .exec(),
    AdminAttendance.countDocuments(),
  ]);

  return {
    items,
    total,
    page: safePage,
    limit: safeLimit,
    totalPages: Math.ceil(total / safeLimit),
  };
};
