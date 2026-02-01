import { Router } from "express";
import {
  createFarm,
  getFarmsByFarmer,
  updateFarm
} from "../controllers/farmController";

const router = Router();

router.post("/farms", createFarm);
router.get("/farms/farmer/:farmerId", getFarmsByFarmer);
router.put("/farms/:id", updateFarm);

export default router;
