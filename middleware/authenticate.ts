import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import env from "../config/env";
import User, { IUser } from "../models/User";

declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}

interface DecodedToken extends JwtPayload {
  _id: string;
}

const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Authorization header is missing" });
    }

    if (!/^Bearer\s+/i.test(authHeader)) {
      return res.status(401).json({ message: "Malformed authorization header" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, env.jwtSecret) as DecodedToken;

    const user = await User.findById(decoded._id);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized!" });
    }

    if (user.accountStatus === "REJECTED") {
      return res.status(403).json({ message: "Account has been rejected" });
    }

    req.user = user;
    next();
  } catch (e) {
    res.status(400).json({ message: "Invalid token!" });
  }
};

export default authenticate;
