import * as shopProductRepo from "./shopProducts.repository";

export const addProductToShop = async (data: any) => {
  return shopProductRepo.addProductToShop(data);
};

export const getShopProducts = async (shopId: string) => {
  return shopProductRepo.getProductsByShop(shopId);
};

export const getProductShops = async (productId: string) => {
  return shopProductRepo.getShopsByProduct(productId);
};

export const updateShopProduct = async (
  id: string,
  price?: number,
  stockStatus?: boolean
) => {
  return shopProductRepo.updateShopProduct(id, price, stockStatus);
};

export const deleteShopProduct = async (id: string) => {
  return shopProductRepo.deleteShopProduct(id);
};