import { Request, Response } from "express";
import * as sessionService from "./sessions.service";

export const saveSession = async (
  req: Request<{ farmerId: string }>,
  res: Response
) => {
  try {
    const session = await sessionService.saveSession(
      req.params.farmerId,
      req.body.current_state,
      req.body.session_data,
      req.body.expires_at ? new Date(req.body.expires_at) : undefined
    );

    res.json(session);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getSession = async (
  req: Request<{ farmerId: string }>,
  res: Response
) => {
  try {
    const session = await sessionService.getFarmerSession(
      req.params.farmerId
    );

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    res.json(session);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSession = async (
  req: Request<{ farmerId: string }>,
  res: Response
) => {
  try {
    await sessionService.clearSession(req.params.farmerId);
    res.json({ message: "Session cleared successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};