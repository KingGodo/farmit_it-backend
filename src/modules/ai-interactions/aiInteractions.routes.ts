import { Router } from "express";
import * as interactionController from "./aiInteractions.controller";

const router = Router();

router.post("/", interactionController.createInteraction);
router.get("/", interactionController.getInteractions);
router.get("/farmer/:farmerId", interactionController.getFarmerInteractions);
router.get("/:id", interactionController.getInteraction);
router.delete("/:id", interactionController.deleteInteraction);

export default router;