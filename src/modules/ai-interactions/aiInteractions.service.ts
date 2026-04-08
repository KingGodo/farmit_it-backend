import * as interactionRepo from "./aiInteractions.repository";

export const createInteraction = async (data: any) => {
  return interactionRepo.createInteraction(data);
};

export const getInteractions = async () => {
  return interactionRepo.getAllInteractions();
};

export const getFarmerInteractions = async (farmerId: string) => {
  return interactionRepo.getInteractionsByFarmer(farmerId);
};

export const getInteraction = async (id: string) => {
  return interactionRepo.getInteractionById(id);
};

export const deleteInteraction = async (id: string) => {
  return interactionRepo.deleteInteraction(id);
};