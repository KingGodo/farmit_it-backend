import * as conversationRepo from "./conversations.repository";

export const createConversation = async (data: any) => {
  return conversationRepo.createConversation(data);
};

export const getFarmerConversations = async (farmerId: string) => {
  return conversationRepo.getConversationsByFarmer(farmerId);
};

export const getConversation = async (id: string) => {
  return conversationRepo.getConversationById(id);
};

export const deleteConversation = async (id: string) => {
  return conversationRepo.deleteConversation(id);
};