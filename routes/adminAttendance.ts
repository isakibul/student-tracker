import { Router } from "express";
import * as adminAttendanceController from "../controller/adminAttendance";
import authorize from "../middleware/authorize";
import validate from "../middleware/validate";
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
router.get("/", adminAttendanceController.listAttendanceSessionsController);

export default router;
