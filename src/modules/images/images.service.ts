import * as repo from "./image.repository";
import { CreateImageDTO } from "./image.repository";

export const createImage = (data: CreateImageDTO) =>
  repo.createImage(data);

export const getAllImages = () =>
  repo.getAllImages();

export const getFarmerImages = (farmerId: string) =>
  repo.getImagesByFarmer(farmerId);

export const getImage = (id: string) =>
  repo.getImageById(id);

export const deleteImage = (id: string) =>
  repo.deleteImage(id);