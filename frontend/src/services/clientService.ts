import { api } from "./api";
import type {
  Client,
  CreateClientRequest,
  UpdateClientRequest,
  ClientsResponse,
  ClientDetailResponse,
} from "../types/client";

export const clientService = {
  async getClients(params?: {
    search?: string;
    status?: string;
  }): Promise<ClientsResponse> {
    const response = await api.get<ClientsResponse>("/clients", { params });
    return response.data;
  },

  async getClientById(id: string): Promise<ClientDetailResponse> {
    const response = await api.get<ClientDetailResponse>(`/clients/${id}`);
    return response.data;
  },

  async createClient(data: CreateClientRequest): Promise<{ success: boolean; data?: Client }> {
    const response = await api.post<{ success: boolean; data?: Client }>("/clients", data);
    return response.data;
  },

  async updateClient(
    id: string,
    data: UpdateClientRequest
  ): Promise<{ success: boolean; data?: Client }> {
    const response = await api.put<{ success: boolean; data?: Client }>(`/clients/${id}`, data);
    return response.data;
  },

  async deleteClient(id: string): Promise<{ success: boolean }> {
    const response = await api.delete<{ success: boolean }>(`/clients/${id}`);
    return response.data;
  },

  async createClientNote(id: string, content: string): Promise<{ success: boolean }> {
    const response = await api.post<{ success: boolean }>(`/clients/${id}/notes`, { content });
    return response.data;
  },
};
