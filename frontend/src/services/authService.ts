import { api } from "./api";
import type { AuthResponse, LoginRequest, RegisterRequest, User } from "../types/auth";

export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/auth/login", credentials);
    if (response.data.data?.token) {
      localStorage.setItem("authToken", response.data.data.token);
    }
    return response.data;
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/auth/register", data);
    if (response.data.data?.token) {
      localStorage.setItem("authToken", response.data.data.token);
    }
    return response.data;
  },

  async getMe(): Promise<{ success: boolean; data?: User; message?: string }> {
    try {
      const response = await api.get<{ success: boolean; data?: User; message?: string }>("/auth/me");
      return response.data;
    } catch (error) {
      return { success: false };
    }
  },

  logout(): void {
    localStorage.removeItem("authToken");
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem("authToken");
  },
};
