import { NextFunction, Request, Response } from "express";

const authorize = (...allowedRoles: string[]) => {
  const normalizedAllowed = allowedRoles.map((r) => r.toUpperCase());

  return (req: Request, res: Response, next: NextFunction): Response | void => {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: "Unauthorized!" });
    }

    const hasRole = user.roles.some((role) =>
      normalizedAllowed.includes(String(role).toUpperCase())
    );
    if (!hasRole) {
      return res
        .status(403)
        .json({ message: "Forbidden: insufficient permissions" });
    }

    next();
  };
};

export default authorize;
