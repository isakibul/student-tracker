const { z } = require("zod");

const accountStatusEnum = z.enum(["PENDING", "ACTIVE", "REJECTED"]);

const createUserSchema = z.object({
  name: z.string().trim().min(3).max(30),
  email: z.string().trim().email(),
  password: z.string().min(6),
  roles: z.array(z.string().min(1)).optional(),
  accountStatus: accountStatusEnum.optional(),
});

const updateUserSchema = z.object({
  name: z.string().trim().min(3).max(30).optional(),
  email: z.string().trim().email().optional(),
  roles: z.array(z.string().min(1)).optional(),
  accountStatus: accountStatusEnum.optional(),
});

const patchUserSchema = z.object({
  name: z.string().trim().min(3).max(30).optional(),
  roles: z.array(z.string().min(1)).optional(),
  accountStatus: accountStatusEnum.optional(),
});

const updateUserStatusSchema = z.object({
  accountStatus: accountStatusEnum,
});

module.exports = {
  createUserSchema,
  updateUserSchema,
  patchUserSchema,
  updateUserStatusSchema,
};
