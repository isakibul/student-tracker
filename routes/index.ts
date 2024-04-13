import { Router } from "express";
import authRoutes from "./auth";
import userRoutes from "./users";
import profileRoutes from "./profile";
import adminAttendanceRoutes from "./adminAttendance";
import authenticate from "../middleware/authenticate";

const router = Router();

router.use("/api/v1/auth", authRoutes);
router.use("/api/v1/users", authenticate, userRoutes);
router.use("/api/v1/profile", authenticate, profileRoutes);
router.use("/api/v1/admin/attendance", authenticate, adminAttendanceRoutes);

export default router;
