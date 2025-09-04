import { Platform } from "react-native";

const getBaseURL = () => {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3001/api';
  }
  return 'http://localhost:3001/api';
};
export const API_CONFIG = {
  baseURL: getBaseURL(),
  timeout: 10000,
  mockDelay: 500,
  useMock: false,
  fallbackToMockOnError: false,
};

export const ENDPOINTS = {
  beverages: '/beverages',
  beverageById: '/beverages/:id',
  orders: '/orders',
};

export const delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));
