import { Request, Response } from "express";
import * as service from "./analysis.service";
import { CreateAnalysisDTO } from "./analysis.repository";

export const createAnalysis = async (
  req: Request<{}, {}, CreateAnalysisDTO>,
  res: Response
) => {
  try {
    const analysis = await service.createAnalysis(req.body);
    res.status(201).json(analysis);
  } catch {
    res.status(500).json({ message: "Failed to create analysis" });
  }
};

export const getAllAnalysis = async (
  _req: Request,
  res: Response
) => {
  try {
    const analysis = await service.getAllAnalysis();
    res.json(analysis);
  } catch {
    res.status(500).json({ message: "Failed to fetch analysis" });
  }
};

export const getImageAnalysis = async (
  req: Request<{ imageId: string }>,
  res: Response
) => {
  try {
    const analysis = await service.getImageAnalysis(
      req.params.imageId
    );
    res.json(analysis);
  } catch {
    res.status(500).json({ message: "Failed to fetch analysis" });
  }
};

export const getAnalysis = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const analysis = await service.getAnalysis(req.params.id);
    if (!analysis)
      return res.status(404).json({ message: "Not found" });

    res.json(analysis);
  } catch {
    res.status(500).json({ message: "Failed to fetch analysis" });
  }
};

export const deleteAnalysis = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    await service.deleteAnalysis(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch {
    res.status(500).json({ message: "Failed to delete analysis" });
  }
};