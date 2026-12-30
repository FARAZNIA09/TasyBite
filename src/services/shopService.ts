
import apiClient from "../lib/axios";

export type Shop = {
  id: number;
  shopName: string;
  location: string;
  rating: number;
  speciality: string;
  category: string;
};

export const getAllShops = async (): Promise<Shop[]> => {
  const response = await apiClient.get<Shop[]>("/shops");

  return response.data;
};
