const { Router } = require("express");
const {
  registerController,
  loginController,
  getCurrentUserController,
  refreshTokenController,
  changePasswordController,
} = require("../controller/auth");
const authenticate = require("../middleware/authenticate");
const { authRateLimiter } = require("../middleware/rateLimiter");
const validate = require("../middleware/validate");
const {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  changePasswordSchema,
} = require("../validators/auth");

const router = Router();

router.post(
  "/register",
  authRateLimiter,
  validate(registerSchema),
  registerController
);
router.post("/login", authRateLimiter, validate(loginSchema), loginController);
router.post("/refresh", validate(refreshTokenSchema), refreshTokenController);
router.get("/me", authenticate, getCurrentUserController);
router.patch(
  "/change-password",
  authenticate,
  validate(changePasswordSchema),
  changePasswordController
);

module.exports = router;
