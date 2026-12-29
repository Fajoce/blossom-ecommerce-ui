import api from "../../api/axios";

export interface DashboardResponse {
  totalProducts: number;

  outOfStock: number;

  totalOrders: number;

  totalSales: number;

  totalUsers: number;
}

export const getDashboard = async (): Promise<DashboardResponse> => {
  const response = await api.get<DashboardResponse>("/api/v1/admin/dashboard");

  return response.data;
};
