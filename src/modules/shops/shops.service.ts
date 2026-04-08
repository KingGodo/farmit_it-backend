import * as shopRepo from "./shops.repository";

export const createShop = async (data: any) => {
  return shopRepo.createShop(data);
};

export const getShops = async () => {
  return shopRepo.getAllShops();
};

export const getShop = async (id: string) => {
  return shopRepo.getShopById(id);
};

export const getProvinceShops = async (province: string) => {
  return shopRepo.getShopsByProvince(province);
};

export const deleteShop = async (id: string) => {
  return shopRepo.deleteShop(id);
};