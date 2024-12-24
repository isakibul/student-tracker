import { Router } from "express";
import authRoutes from "./auth";
import userRoutes from "./users";
import profileRoutes from "./profile";
import adminAttendanceRoutes from "./adminAttendance";
import studentAttendanceRoutes from "./studentAttendance";
import authenticate from "../middleware/authenticate";
import noCache from "../middleware/noCache";

const router = Router();

router.use("/api/v1/auth", noCache, authRoutes);
router.use("/api/v1/users", authenticate, userRoutes);
router.use("/api/v1/profile", authenticate, profileRoutes);
router.use("/api/v1/admin/attendance", authenticate, adminAttendanceRoutes);
router.use("/api/v1/student/attendance", authenticate, studentAttendanceRoutes);

export default router;
