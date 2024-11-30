import { Router } from "express";
import * as userController from "../controller/users";
import authorize from "../middleware/authorize";
import validate from "../middleware/validate";
import validateObjectId from "../middleware/validateObjectId";
import {
  createUserSchema,
  updateUserSchema,
  patchUserSchema,
  updateUserStatusSchema,
} from "../validators/user";

const router = Router();

router.use(authorize("ADMIN"));

router.get("/:userId", validateObjectId("userId"), userController.getUserById);
router.put(
  "/:userId",
  validateObjectId("userId"),
  validate(updateUserSchema),
  userController.putUserById
);
router.patch(
  "/:userId/status",
  validateObjectId("userId"),
  validate(updateUserStatusSchema),
  userController.patchUserStatus
);
router.patch(
  "/:userId",
  validateObjectId("userId"),
  validate(patchUserSchema),
  userController.patchUserById
);
router.delete(
  "/:userId",
  validateObjectId("userId"),
  userController.deleteUserById
);
router.get("/", userController.getUsers);
router.post("/", validate(createUserSchema), userController.postUser);

export default router;

