import { Router } from "express";
import * as studentAttendanceController from "../controller/studentAttendance";
import * as attendanceReportController from "../controller/attendanceReport";
import validateObjectId from "../middleware/validateObjectId";

const router = Router();

router.get(
  "/status",
  studentAttendanceController.getStudentAttendanceStatusController
);
router.get("/my", studentAttendanceController.getMyAttendanceHistoryController);
router.get(
  "/summary",
  attendanceReportController.getMyAttendanceSummaryController
);
router.post(
  "/:id",
  validateObjectId("id"),
  studentAttendanceController.submitAttendanceController
);

export default router;
