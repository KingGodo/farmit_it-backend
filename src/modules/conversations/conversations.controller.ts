import { Request, Response } from "express";
import * as conversationService from "./conversations.service";

export const createConversation = async (req: Request, res: Response) => {
  try {
    const conversation = await conversationService.createConversation(req.body);
    res.status(201).json(conversation);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFarmerConversations = async (
  req: Request<{ farmerId: string }>,
  res: Response
) => {
  try {
    const conversations = await conversationService.getFarmerConversations(
      req.params.farmerId
    );
    res.json(conversations);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getConversation = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const conversation = await conversationService.getConversation(
      req.params.id
    );

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    res.json(conversation);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteConversation = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    await conversationService.deleteConversation(req.params.id);
    res.json({ message: "Conversation deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};