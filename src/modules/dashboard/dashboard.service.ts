import * as dashboardRepository from "./dashboard.repository";

export const getDashboardStats = async () => {
  return dashboardRepository.getDashboardStats();
};