const { Router } = require("express");
const studentAttendanceController = require("../controller/studentAttendance");
const attendanceReportController = require("../controller/attendanceReport");
const validateObjectId = require("../middleware/validateObjectId");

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

module.exports = router;
