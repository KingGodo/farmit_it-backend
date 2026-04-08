import { Router } from "express";
import * as shopController from "./shops.controller";

const router = Router();

router.post("/", shopController.createShop);
router.get("/", shopController.getShops);
router.get("/province/:province", shopController.getProvinceShops);
router.get("/:id", shopController.getShop);
router.delete("/:id", shopController.deleteShop);

export default router;