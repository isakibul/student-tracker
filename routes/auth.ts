import { Router } from "express";
import {
  registerController,
  loginController,
  getCurrentUserController,
  refreshTokenController,
  changePasswordController,
} from "../controller/auth";
import authenticate from "../middleware/authenticate";
import validate from "../middleware/validate";
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  changePasswordSchema,
} from "../validators/auth";

const router = Router();

router.post("/register", validate(registerSchema), registerController);
router.post("/login", validate(loginSchema), loginController);
router.post("/refresh", validate(refreshTokenSchema), refreshTokenController);
router.get("/me", authenticate, getCurrentUserController);
router.patch(
  "/change-password",
  authenticate,
  validate(changePasswordSchema),
  changePasswordController
);

export default router;
