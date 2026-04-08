import * as sessionRepo from "./sessions.repository";

export const saveSession = async (
  farmerId: string,
  currentState?: string,
  sessionData?: any,
  expiresAt?: Date
) => {
  return sessionRepo.upsertSession(
    farmerId,
    currentState,
    sessionData,
    expiresAt
  );
};

export const getFarmerSession = async (farmerId: string) => {
  return sessionRepo.getSession(farmerId);
};

export const clearSession = async (farmerId: string) => {
  return sessionRepo.deleteSession(farmerId);
};

export const cleanupExpired = async () => {
  return sessionRepo.deleteExpiredSessions();
};