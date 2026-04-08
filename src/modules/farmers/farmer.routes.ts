import { Router } from "express";
import * as farmerController from "./farmer.controller";

const router = Router();

router.post("/", farmerController.createFarmer);
router.get("/", farmerController.getFarmers);
router.get("/:id", farmerController.getFarmer);
router.put("/:id", farmerController.updateFarmer);
router.delete("/:id", farmerController.deleteFarmer);

export default router;