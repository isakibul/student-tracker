import { z } from "zod";

export const enableAttendanceSchema = z.object({
  timeLimit: z
    .number()
    .int("Time limit must be a whole number of minutes")
    .min(1, "Time limit must be at least 1 minute")
    .max(180, "Time limit cannot exceed 180 minutes")
    .optional(),
});
