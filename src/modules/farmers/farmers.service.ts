import * as farmerRepo from "./farmers.repository";

export const createFarmer = async (data: any) => {
  // You can add validation logic here
  return farmerRepo.createFarmer(data);
};

export const getFarmers = async () => {
  return farmerRepo.getAllFarmers();
};

export const getFarmer = async (id: string) => {
  return farmerRepo.getFarmerById(id);
};

export const updateFarmer = async (id: string, data: any) => {
  return farmerRepo.updateFarmer(id, data);
};

export const deleteFarmer = async (id: string) => {
  return farmerRepo.deleteFarmer(id);
};