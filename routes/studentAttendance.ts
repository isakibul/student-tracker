import { Router } from "express";
import * as studentAttendanceController from "../controller/studentAttendance";
import validateObjectId from "../middleware/validateObjectId";

const router = Router();

router.get("/status", studentAttendanceController.getStudentAttendanceStatusController);
router.get("/my", studentAttendanceController.getMyAttendanceHistoryController);
router.post(
  "/:id",
  validateObjectId("id"),
  studentAttendanceController.submitAttendanceController
);

export default router;
