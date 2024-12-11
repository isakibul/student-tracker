import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import env from "../config/env";
import { findUserByProperty, createNewUser, CreateUserInput } from "./user";
import error from "../utils/error";
import { normalizeEmail } from "../utils/sanitize";

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthTokens {
  token: string;
  refreshToken: string;
}

export const registerService = async ({
  name,
  email,
  password,
  roles,
  accountStatus,
}: CreateUserInput) => {
  const normalizedEmail = normalizeEmail(email);
  const user = await findUserByProperty("email", normalizedEmail);

  if (user) throw error("User already exists!", 400);

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  return createNewUser({
    name,
    email: normalizedEmail,
    password: hash,
    roles,
    accountStatus,
  });
};

export const loginService = async ({
  email,
  password,
}: LoginInput): Promise<AuthTokens> => {
  const user = await findUserByProperty("email", normalizeEmail(email));

  if (!user) throw error("Invalid credential!", 400);

  if (user.accountStatus === "REJECTED") {
    throw error("Account has been rejected", 403);
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) throw error("Invalid credential!", 400);

  const payload = {
    _id: user._id,
    name: user.name,
    email: user.email,
    roles: user.roles,
    accountStatus: user.accountStatus,
  };

  const token = jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"],
  });

  const refreshToken = jwt.sign({ _id: user._id }, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshExpiresIn as SignOptions["expiresIn"],
  });

  return { token, refreshToken };
};

export const refreshTokenService = async (
  refreshToken: string
): Promise<AuthTokens> => {
  const decoded = jwt.verify(refreshToken, env.jwtRefreshSecret) as {
    _id: string;
  };

  const user = await findUserByProperty("_id", decoded._id);
  if (!user) {
    throw error("User not found", 401);
  }

  if (user.accountStatus === "REJECTED") {
    throw error("Account has been rejected", 403);
  }

  const payload = {
    _id: user._id,
    name: user.name,
    email: user.email,
    roles: user.roles,
    accountStatus: user.accountStatus,
  };

  const token = jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"],
  });

  const nextRefreshToken = jwt.sign({ _id: user._id }, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshExpiresIn as SignOptions["expiresIn"],
  });

  return { token, refreshToken: nextRefreshToken };
};

export const changePasswordService = async (
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<void> => {
  const user = await findUserByProperty("_id", userId);
  if (!user) {
    throw error("User not found", 404);
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) {
    throw error("Current password is incorrect", 400);
  }

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(newPassword, salt);
  await user.save();
};

