import { Router } from "express";
import * as adminAttendanceController from "../controller/adminAttendance";
import * as attendanceReportController from "../controller/attendanceReport";
import authorize from "../middleware/authorize";
import validate from "../middleware/validate";
import validateObjectId from "../middleware/validateObjectId";
import { enableAttendanceSchema } from "../validators/attendance";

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

export default router;

