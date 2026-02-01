import { Router } from "express";
import { verifyWebhook, receiveMessage } from "../controllers/whatsappController";

const router = Router();

// ✅ Webhook verification
router.get("/webhook", verifyWebhook);

// 📩 Receive incoming WhatsApp messages
router.post("/webhook", receiveMessage);

// 🔹 Future endpoints can be added here, for example:
// router.post("/farm-info", submitFarmInfo);

export default router;
