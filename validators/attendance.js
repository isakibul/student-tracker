const { z } = require("zod");

const enableAttendanceSchema = z.object({
  timeLimit: z
    .number()
    .int("Time limit must be a whole number of minutes")
    .min(1, "Time limit must be at least 1 minute")
    .max(180, "Time limit cannot exceed 180 minutes")
    .optional(),
  title: z.string().trim().max(120).optional(),
  notes: z.string().trim().max(500).optional(),
});

module.exports = { enableAttendanceSchema };
