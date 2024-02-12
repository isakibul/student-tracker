import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findUserByProperty, createNewUser, CreateUserInput } from "./user";
import error from "../utils/error";

export interface LoginInput {
  email: string;
  password: string;
}

export const registerService = async ({
  name,
  email,
  password,
  roles,
  accountStatus,
}: CreateUserInput) => {
  const user = await findUserByProperty("email", email);

  if (user) throw error("User already exists!", 400);

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  return createNewUser({ name, email, password: hash, roles, accountStatus });
};

export const loginService = async ({
  email,
  password,
}: LoginInput): Promise<string> => {
  const user = await findUserByProperty("email", email);

  if (!user) throw error("Invalid credential!", 400);

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) throw error("Invalid credential!", 400);

  const payload = {
    _id: user._id,
    name: user.name,
    email: user.email,
    roles: user.roles,
    accountStatus: user.accountStatus,
  };

  return jwt.sign(payload, "secret-key", { expiresIn: "1h" });
};
