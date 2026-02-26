import { Request, Response, NextFunction } from "express";

/* ===============================
   LOGIN VALIDATION
================================ */
export const validateLogin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  if (!req.body) {
    return res.status(400).json({
      message: "Request body is required",
    });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password required",
    });
  }

  next();
};

/* ===============================
   REGISTER VALIDATION
================================ */
export const validateRegister = (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  // 🔥 Prevent destructuring crash
  if (!req.body) {
    return res.status(400).json({
      message: "Request body is required",
    });
  }

  const { fullname, email, password } = req.body;

  if (!fullname || !email || !password) {
    return res.status(400).json({
      message: "Fullname, email and password required",
    });
  }

  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters",
    });
  }

  next();
};