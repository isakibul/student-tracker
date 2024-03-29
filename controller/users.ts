import { NextFunction, Request, Response } from "express";
import { AccountStatus } from "../models/User";
import * as userService from "../service/user";
import * as authService from "../service/auth";
import error from "../utils/error";

export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { search, role, accountStatus, sortBy, sortOrder, page, limit, select } =
      req.query;

    const result = await userService.findUsers({
      search: typeof search === "string" ? search : undefined,
      role: typeof role === "string" ? role : undefined,
      accountStatus:
        typeof accountStatus === "string"
          ? (accountStatus as AccountStatus)
          : undefined,
      sortBy: typeof sortBy === "string" ? sortBy : undefined,
      sortOrder: sortOrder === "asc" ? "asc" : "desc",
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
      select: typeof select === "string" ? select : undefined,
    });

    res.status(200).json(result);
  } catch (e) {
    next(e);
  }
};

export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { userId } = req.params as { userId: string };
  try {
    const user = await userService.findUserByProperty("_id", userId);
    if (!user) {
      throw error("User not found", 404);
    }
    return res.status(200).json(user);
  } catch (e) {
    next(e);
  }
};

export const postUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { name, email, password, roles, accountStatus } = req.body;
  try {
    const user = await authService.registerService({
      name,
      email,
      password,
      roles,
      accountStatus,
    });
    res.status(201).json(user);
  } catch (e) {
    next(e);
  }
};

export const putUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { userId } = req.params as { userId: string };
  const { name, email, roles, accountStatus } = req.body;

  try {
    const user = await userService.updateUser(userId, {
      name,
      email,
      roles,
      accountStatus,
    });

    if (!user) {
      throw error("User not found", 404);
    }

    return res.status(200).json(user);
  } catch (e) {
    next(e);
  }
};

export const patchUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { userId } = req.params as { userId: string };
  const { name, roles, accountStatus } = req.body;

  try {
    const user = await userService.findUserByProperty("_id", userId);

    if (!user) {
      throw error("User not found", 404);
    }

    user.name = name ?? user.name;
    user.roles = roles ?? user.roles;
    user.accountStatus = accountStatus ?? user.accountStatus;

    await user.save();
    return res.status(200).json(user);
  } catch (e) {
    next(e);
  }
};

export const patchUserStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { userId } = req.params as { userId: string };
  const { accountStatus } = req.body as { accountStatus: AccountStatus };

  try {
    const user = await userService.updateUserStatus(userId, accountStatus);
    if (!user) {
      throw error("User not found", 404);
    }
    return res.status(200).json(user);
  } catch (e) {
    next(e);
  }
};

export const deleteUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const { userId } = req.params as { userId: string };

  try {
    const user = await userService.findUserByProperty("_id", userId);

    if (!user) {
      throw error("User not found", 404);
    }

    await user.deleteOne();
    return res.status(204).send();
  } catch (e) {
    next(e);
  }
};
