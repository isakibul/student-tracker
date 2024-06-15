const { Router } = require("express");
const {
  getMyProfile,
  updateMyProfile,
  getProfileByUserId,
} = require("../controller/profile");
const authorize = require("../middleware/authorize");
const validate = require("../middleware/validate");
const validateObjectId = require("../middleware/validateObjectId");
const { updateProfileSchema } = require("../validators/profile");

const router = Router();

router.get("/me", getMyProfile);
router.patch("/me", validate(updateProfileSchema), updateMyProfile);
router.get(
  "/:userId",
  authorize("ADMIN"),
  validateObjectId("userId"),
  getProfileByUserId
);

module.exports = router;
