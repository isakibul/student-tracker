import AdminAttendance, { IAdminAttendance } from "../models/AdminAttendance";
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
