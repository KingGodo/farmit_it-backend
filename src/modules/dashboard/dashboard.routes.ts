import { Router } from "express";
import * as dashboardController from "./dashboard.controller";
import { authenticateAdmin } from "../../middleware/auth.middleware";

const router = Router();

router.get(
  "/stats",
  authenticateAdmin,
  dashboardController.getDashboardStats
);

export default router;