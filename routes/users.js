const { Router } = require("express");
const userController = require("../controller/users");
const authorize = require("../middleware/authorize");
const validate = require("../middleware/validate");
const validateObjectId = require("../middleware/validateObjectId");
const {
  createUserSchema,
  updateUserSchema,
  patchUserSchema,
  updateUserStatusSchema,
} = require("../validators/user");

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

module.exports = router;
