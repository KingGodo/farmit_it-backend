import { Request, Response, NextFunction } from "express";
import {
  loginAdminService,
  registerAdminService,
} from "./auth.service";

/* ===============================
   REGISTER ADMIN
================================ */
export const registerAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const { fullname, email, password } = req.body;

    const user = await registerAdminService(
      fullname,
      email,
      password
    );

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      data: user,
    });

  } catch (error) {
    next(error);
  }
};

/* ===============================
   LOGIN ADMIN
================================ */
export const loginAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {

    const { email, password } = req.body;

    const data = await loginAdminService(
      email,
      password
    );

    res.json({
      success: true,
      message: "Login successful",
      data,
    });

  } catch (error) {
    next(error);
  }
};