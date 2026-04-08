import { Router } from "express";
import * as sessionController from "./sessions.controller";

const router = Router();

router.put("/:farmerId", sessionController.saveSession);
router.get("/:farmerId", sessionController.getSession);
router.delete("/:farmerId", sessionController.deleteSession);

export default router;