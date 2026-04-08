import { Router } from "express";
import * as controller from "./images.controller";

const router = Router();

router.post("/", controller.createImage);
router.get("/", controller.getAllImages); // THIS FIXES YOUR ERROR
router.get("/farmer/:farmerId", controller.getFarmerImages);
router.get("/:id", controller.getImage);
router.delete("/:id", controller.deleteImage);

export default router;