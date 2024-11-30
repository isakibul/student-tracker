import { describe, expect, it } from "vitest";
import { registerSchema, loginSchema, changePasswordSchema } from "../validators/auth";
import { updateUserStatusSchema } from "../validators/user";
import { updateProfileSchema } from "../validators/profile";
import { enableAttendanceSchema } from "../validators/attendance";

describe("request validators", () => {
  it("validates register payload", () => {
    expect(
      registerSchema.safeParse({
        name: "Sakibul",
        email: "sakib@example.com",
        password: "password123",
      }).success
    ).toBe(true);

    expect(
      registerSchema.safeParse({
        name: "ab",
        email: "not-an-email",
        password: "123",
      }).success
    ).toBe(false);
  });

  it("validates login and changePassword payloads", () => {
    expect(
      loginSchema.safeParse({ email: "a@b.com", password: "secret" }).success
    ).toBe(true);
    expect(
      changePasswordSchema.safeParse({
        currentPassword: "old",
        newPassword: "short",
      }).success
    ).toBe(false);
  });

  it("validates user status, profile, and attendance schemas", () => {
    expect(
      updateUserStatusSchema.safeParse({ accountStatus: "ACTIVE" }).success
    ).toBe(true);
    expect(
      updateUserStatusSchema.safeParse({ accountStatus: "INVALID" }).success
    ).toBe(false);

    expect(
      updateProfileSchema.safeParse({
        firstName: "Jane",
        avatar: "https://example.com/avatar.png",
      }).success
    ).toBe(true);
    expect(
      updateProfileSchema.safeParse({ avatar: "not-a-url" }).success
    ).toBe(false);

    expect(enableAttendanceSchema.safeParse({ timeLimit: 15 }).success).toBe(true);
    expect(enableAttendanceSchema.safeParse({ timeLimit: 0 }).success).toBe(false);
  });
});

