import { Request, Response } from "express";
import * as imageService from "./images.service";
import { CreateImageDTO } from "./image.repository";

/* =====================================
   CREATE IMAGE
===================================== */
export const createImage = async (
  req: Request<{}, {}, CreateImageDTO>,
  res: Response
) => {
  try {
    const image = await imageService.createImage(req.body);
    res.status(201).json(image);
  } catch {
    res.status(500).json({ message: "Failed to create image" });
  }
};

/* =====================================
   GET ALL IMAGES (ADMIN)
===================================== */
export const getAllImages = async (
  _req: Request,
  res: Response
) => {
  try {
    const images = await imageService.getAllImages();
    res.json(images);
  } catch {
    res.status(500).json({ message: "Failed to fetch images" });
  }
};

/* =====================================
   GET FARMER IMAGES
===================================== */
export const getFarmerImages = async (
  req: Request<{ farmerId: string }>,
  res: Response
) => {
  try {
    const images = await imageService.getFarmerImages(
      req.params.farmerId
    );
    res.json(images);
  } catch {
    res.status(500).json({ message: "Failed to fetch farmer images" });
  }
};

/* =====================================
   GET SINGLE IMAGE
===================================== */
export const getImage = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const image = await imageService.getImage(req.params.id);

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    res.json(image);
  } catch {
    res.status(500).json({ message: "Failed to fetch image" });
  }
};

/* =====================================
   DELETE IMAGE
===================================== */
export const deleteImage = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    await imageService.deleteImage(req.params.id);
    res.json({ message: "Image deleted successfully" });
  } catch {
    res.status(500).json({ message: "Failed to delete image" });
  }
};