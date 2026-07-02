import { api } from "./api";
import type { Lead, CreateLeadRequest, UpdateLeadRequest, LeadsResponse } from "../types/lead";

export const leadService = {
  async getLeads(params?: { stage?: string }): Promise<LeadsResponse> {
    const response = await api.get<LeadsResponse>("/leads", { params });
    return response.data;
  },

  async getLeadById(id: string): Promise<{ success: boolean; data?: Lead }> {
    const response = await api.get<{ success: boolean; data?: Lead }>(`/leads/${id}`);
    return response.data;
  },

  async createLead(data: CreateLeadRequest): Promise<{ success: boolean; data?: Lead }> {
    const response = await api.post<{ success: boolean; data?: Lead }>("/leads", data);
    return response.data;
  },

  async updateLead(
    id: string,
    data: UpdateLeadRequest
  ): Promise<{ success: boolean; data?: Lead }> {
    const response = await api.put<{ success: boolean; data?: Lead }>(`/leads/${id}`, data);
    return response.data;
  },

  async deleteLead(id: string): Promise<{ success: boolean }> {
    const response = await api.delete<{ success: boolean }>(`/leads/${id}`);
    return response.data;
  },
};
