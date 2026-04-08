import { Request, Response } from "express";
import * as shopService from "./shops.service";

export const createShop = async (req: Request, res: Response) => {
  try {
    const shop = await shopService.createShop(req.body);
    res.status(201).json(shop);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getShops = async (_req: Request, res: Response) => {
  try {
    const shops = await shopService.getShops();
    res.json(shops);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getShop = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const shop = await shopService.getShop(req.params.id);

    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    res.json(shop);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getProvinceShops = async (
  req: Request<{ province: string }>,
  res: Response
) => {
  try {
    const shops = await shopService.getProvinceShops(req.params.province);
    res.json(shops);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteShop = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    await shopService.deleteShop(req.params.id);
    res.json({ message: "Shop deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};