import { Request, Response } from "express";
import * as dashboardService from "./dashboard.service";

export const getDashboardStats = async (
  _req: Request,
  res: Response
) => {
  try {
    const stats = await dashboardService.getDashboardStats();
    res.json(stats);
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to fetch dashboard stats",
      error: error.message,
    });
  }
};