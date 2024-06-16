const { Router } = require("express");
const adminAttendanceController = require("../controller/adminAttendance");
const attendanceReportController = require("../controller/attendanceReport");
const authorize = require("../middleware/authorize");
const validate = require("../middleware/validate");
const validateObjectId = require("../middleware/validateObjectId");
const { enableAttendanceSchema } = require("../validators/attendance");

const router = Router();

router.use(authorize("ADMIN"));

router.post(
  "/enable",
  validate(enableAttendanceSchema),
  adminAttendanceController.enableAttendanceController
);
router.patch("/disable", adminAttendanceController.disableAttendanceController);
router.get("/status", adminAttendanceController.getAttendanceStatusController);
router.get(
  "/:id/report",
  validateObjectId("id"),
  attendanceReportController.getSessionReportController
);
router.get(
  "/:id/export",
  validateObjectId("id"),
  attendanceReportController.exportSessionCsvController
);
router.get("/", adminAttendanceController.listAttendanceSessionsController);

module.exports = router;
