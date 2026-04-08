import { Router } from "express";
import * as conversationController from "./conversations.controller";

const router = Router();

router.post("/", conversationController.createConversation);
router.get("/farmer/:farmerId", conversationController.getFarmerConversations);
router.get("/:id", conversationController.getConversation);
router.delete("/:id", conversationController.deleteConversation);

export default router;