import AdminAttendance, { IAdminAttendance } from "../models/AdminAttendance";
import { isAttendanceExpired } from "../utils/attendance";
import error from "../utils/error";

export const enableAttendance = async (
  timeLimit = 5
): Promise<IAdminAttendance> => {
  const running = await AdminAttendance.findOne({ status: "RUNNING" });
  if (running) {
    throw error("An attendance session is already running", 400);
  }

  const attendance = new AdminAttendance({ timeLimit });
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
