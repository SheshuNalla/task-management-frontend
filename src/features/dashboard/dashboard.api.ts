import { api } from "@/lib/axios";
import type {
  DashboardApiResponse,
  DashboardStats,
} from "./dashboard.types";

export const dashboardApi = {
  async getStats(): Promise<DashboardStats> {
    const response = await api.get<DashboardApiResponse>("/dashboard");

    return response.data.data;
  },
};