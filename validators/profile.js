const { z } = require("zod");

const updateProfileSchema = z.object({
  firstName: z.string().trim().min(1).max(50).optional(),
  lastName: z.string().trim().min(1).max(50).optional(),
  phone: z.string().trim().min(6).max(20).optional(),
  avatar: z.string().trim().url("Avatar must be a valid URL").optional(),
  bio: z.string().trim().max(300).optional(),
  department: z.string().trim().max(100).optional(),
});

module.exports = { updateProfileSchema };
