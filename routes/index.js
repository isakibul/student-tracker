const { Router } = require("express");
const authRoutes = require("./auth");
const userRoutes = require("./users");
const profileRoutes = require("./profile");
const adminAttendanceRoutes = require("./adminAttendance");
const studentAttendanceRoutes = require("./studentAttendance");
const authenticate = require("../middleware/authenticate");
const noCache = require("../middleware/noCache");

const router = Router();

router.use("/api/v1/auth", noCache, authRoutes);
router.use("/api/v1/users", authenticate, userRoutes);
router.use("/api/v1/profile", authenticate, profileRoutes);
router.use("/api/v1/admin/attendance", authenticate, adminAttendanceRoutes);
router.use("/api/v1/student/attendance", authenticate, studentAttendanceRoutes);

module.exports = router;
