import { NextFunction, Request, Response } from "express";
import {
  registerService,
  loginService,
  refreshTokenService,
  changePasswordService,
} from "../service/auth";

export const registerController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Invalid credentials!" });
  }

  try {
    const user = await registerService({ name, email, password });
    return res.status(201).json({ message: "User created successfully", user });
  } catch (e) {
    next(e);
  }
};

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { email, password } = req.body;

  try {
    const { token, refreshToken } = await loginService({ email, password });
    return res
      .status(200)
      .json({ message: "Login successful!", token, refreshToken });
  } catch (e) {
    next(e);
  }
};

export const getCurrentUserController = (
  req: Request,
  res: Response
): Response => {
  return res.status(200).json({ user: req.user });
};

export const refreshTokenController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { refreshToken } = req.body;

  try {
    const tokens = await refreshTokenService(refreshToken);
    return res.status(200).json({ message: "Token refreshed", ...tokens });
  } catch (e) {
    next(e);
  }
};

export const changePasswordController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { currentPassword, newPassword } = req.body;

  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  try {
    await changePasswordService(
      String(req.user._id),
      currentPassword,
      newPassword
    );
    return res.status(200).json({ message: "Password updated successfully" });
  } catch (e) {
    next(e);
  }
};

