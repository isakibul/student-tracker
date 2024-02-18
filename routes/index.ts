import { Router } from "express";
import authRoutes from "./auth";
import userRoutes from "./users";
import authenticate from "../middleware/authenticate";

const router = Router();

router.use("/api/v1/auth", authRoutes);
router.use("/api/v1/users", authenticate, userRoutes);

export default router;
