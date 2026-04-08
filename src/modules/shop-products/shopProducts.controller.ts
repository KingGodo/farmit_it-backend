import { Request, Response } from "express";
import * as shopProductService from "./shopProducts.service";

export const addProductToShop = async (req: Request, res: Response) => {
  try {
    const record = await shopProductService.addProductToShop(req.body);
    res.status(201).json(record);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getShopProducts = async (
  req: Request<{ shopId: string }>,
  res: Response
) => {
  try {
    const products = await shopProductService.getShopProducts(
      req.params.shopId
    );
    res.json(products);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductShops = async (
  req: Request<{ productId: string }>,
  res: Response
) => {
  try {
    const shops = await shopProductService.getProductShops(
      req.params.productId
    );
    res.json(shops);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateShopProduct = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const updated = await shopProductService.updateShopProduct(
      req.params.id,
      req.body.price,
      req.body.stock_status
    );
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteShopProduct = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    await shopProductService.deleteShopProduct(req.params.id);
    res.json({ message: "Shop product removed successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};