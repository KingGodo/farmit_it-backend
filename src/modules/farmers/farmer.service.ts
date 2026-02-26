import {
  findFarmerByPhone,
  createFarmer,
} from "./farmer.repository";

/*
==================================
GET OR CREATE FARMER
==================================
*/
export const getOrCreateFarmer = async (
  phone: string
) => {

  let farmer = await findFarmerByPhone(phone);

  if (!farmer) {
    console.log("🌱 New farmer detected");

    farmer = await createFarmer(phone);
  }

  return farmer;
};