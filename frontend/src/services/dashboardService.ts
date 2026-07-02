import { api } from "./api";
import type { DashboardResponse } from "../types/dashboard";

export const dashboardService = {
  async getStats(): Promise<DashboardResponse> {
    const response = await api.get<DashboardResponse>("/dashboard/stats");
    return response.data;
  },
};
