import { Request, Response } from "express";
import * as farmerService from "./farmers.service";

export const createFarmer = async (req: Request, res: Response) => {
  try {
    const farmer = await farmerService.createFarmer(req.body);
    res.status(201).json(farmer);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFarmers = async (_req: Request, res: Response) => {
  try {
    const farmers = await farmerService.getFarmers();
    res.json(farmers);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFarmer = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const farmer = await farmerService.getFarmer(req.params.id);

    if (!farmer) {
      return res.status(404).json({ message: "Farmer not found" });
    }

    res.json(farmer);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateFarmer = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const farmer = await farmerService.updateFarmer(
      req.params.id,
      req.body
    );
    res.json(farmer);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteFarmer = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    await farmerService.deleteFarmer(req.params.id);
    res.json({ message: "Farmer deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};