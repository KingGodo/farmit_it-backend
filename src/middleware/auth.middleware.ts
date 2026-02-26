import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ENV } from "../config/env";

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticateAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {

  const authHeader =
    req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({
      message: "No token provided",
    });

  const token = authHeader.split(" ")[1];

  try {

    const decoded = jwt.verify(
      token,
      ENV.JWT.SECRET
    );

    req.user = decoded;

    next();

  } catch {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
};