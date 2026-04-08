import * as productRepo from "./products.repository";

export const createProduct = async (data: any) => {
  return productRepo.createProduct(data);
};

export const getProducts = async () => {
  return productRepo.getAllProducts();
};

export const getProduct = async (id: string) => {
  return productRepo.getProductById(id);
};

export const getDiseaseProducts = async (disease: string) => {
  return productRepo.getProductsByDisease(disease);
};

export const deleteProduct = async (id: string) => {
  return productRepo.deleteProduct(id);
};