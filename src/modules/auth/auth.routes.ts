import express from "express";
import {
  loginAdmin,
  registerAdmin,
} from "./auth.controller";
import {
  validateLogin,
  validateRegister,
} from "./auth.validation";

const router = express.Router();

/* ===============================
   ADMIN REGISTER
================================ */
router.post(
  "/register",
  validateRegister,
  registerAdmin
);

/* ===============================
   ADMIN LOGIN
================================ */
router.post(
  "/login",
  validateLogin,
  loginAdmin
);

export default router;