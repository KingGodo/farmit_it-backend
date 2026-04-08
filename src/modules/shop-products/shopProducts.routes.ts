import { Router } from "express";
import * as shopProductController from "./shopProducts.controller";

const router = Router();

router.post("/", shopProductController.addProductToShop);
router.get("/shop/:shopId", shopProductController.getShopProducts);
router.get("/product/:productId", shopProductController.getProductShops);
router.put("/:id", shopProductController.updateShopProduct);
router.delete("/:id", shopProductController.deleteShopProduct);

export default router;