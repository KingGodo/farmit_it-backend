import { Router } from "express";
import * as productController from "./products.controller";

const router = Router();

router.post("/", productController.createProduct);
router.get("/", productController.getProducts);
router.get("/disease/:disease", productController.getDiseaseProducts);
router.get("/:id", productController.getProduct);
router.delete("/:id", productController.deleteProduct);

export default router;