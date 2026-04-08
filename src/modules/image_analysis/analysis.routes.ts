import { Router } from "express";
import * as controller from "./analysis.controller";

const router = Router();

router.post("/", controller.createAnalysis);
router.get("/", controller.getAllAnalysis); // NEW
router.get("/image/:imageId", controller.getImageAnalysis);
router.get("/:id", controller.getAnalysis);
router.delete("/:id", controller.deleteAnalysis);

export default router;