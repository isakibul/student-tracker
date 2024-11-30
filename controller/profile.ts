import { NextFunction, Request, Response } from "express";
import { findProfileByUserId, upsertProfile } from "../service/profile";
import error from "../utils/error";

export const getMyProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  try {
    const profile = await findProfileByUserId(String(req.user._id));
    if (!profile) {
      return res.status(200).json({ profile: null, user: req.user });
    }
    return res.status(200).json(profile);
  } catch (e) {
    next(e);
  }
};

export const updateMyProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized!" });
  }

  try {
    const profile = await upsertProfile(String(req.user._id), req.body);
    return res.status(200).json(profile);
  } catch (e) {
    next(e);
  }
};

export const getProfileByUserId = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { userId } = req.params as { userId: string };

  try {
    const profile = await findProfileByUserId(userId);
    if (!profile) {
      throw error("Profile not found", 404);
    }
    return res.status(200).json(profile);
  } catch (e) {
    next(e);
  }
};

