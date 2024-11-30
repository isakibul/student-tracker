import { Router } from "express";
import {
  getMyProfile,
  updateMyProfile,
  getProfileByUserId,
} from "../controller/profile";
import authorize from "../middleware/authorize";
import validate from "../middleware/validate";
import validateObjectId from "../middleware/validateObjectId";
import { updateProfileSchema } from "../validators/profile";

const router = Router();

router.get("/me", getMyProfile);
router.patch("/me", validate(updateProfileSchema), updateMyProfile);
router.get(
  "/:userId",
  authorize("ADMIN"),
  validateObjectId("userId"),
  getProfileByUserId
);

export default router;

