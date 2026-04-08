import { Request, Response } from "express";
import * as interactionService from "./aiInteractions.service";

export const createInteraction = async (req: Request, res: Response) => {
  try {
    const interaction = await interactionService.createInteraction(req.body);
    res.status(201).json(interaction);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getInteractions = async (_req: Request, res: Response) => {
  try {
    const interactions = await interactionService.getInteractions();
    res.json(interactions);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFarmerInteractions = async (
  req: Request<{ farmerId: string }>,
  res: Response
) => {
  try {
    const interactions = await interactionService.getFarmerInteractions(
      req.params.farmerId
    );
    res.json(interactions);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getInteraction = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const interaction = await interactionService.getInteraction(
      req.params.id
    );

    if (!interaction) {
      return res.status(404).json({ message: "Interaction not found" });
    }

    res.json(interaction);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteInteraction = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    await interactionService.deleteInteraction(req.params.id);
    res.json({ message: "Interaction deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};