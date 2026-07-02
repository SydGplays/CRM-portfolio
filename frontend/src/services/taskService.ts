import { api } from "./api";
import type { Task, CreateTaskRequest, UpdateTaskRequest, TasksResponse } from "../types/task";

export const taskService = {
  async getTasks(params?: { completed?: boolean }): Promise<TasksResponse> {
    const response = await api.get<TasksResponse>("/tasks", { params });
    return response.data;
  },

  async getTaskById(id: string): Promise<{ success: boolean; data?: Task }> {
    const response = await api.get<{ success: boolean; data?: Task }>(`/tasks/${id}`);
    return response.data;
  },

  async createTask(data: CreateTaskRequest): Promise<{ success: boolean; data?: Task }> {
    const response = await api.post<{ success: boolean; data?: Task }>("/tasks", data);
    return response.data;
  },

  async updateTask(
    id: string,
    data: UpdateTaskRequest
  ): Promise<{ success: boolean; data?: Task }> {
    const response = await api.put<{ success: boolean; data?: Task }>(`/tasks/${id}`, data);
    return response.data;
  },

  async deleteTask(id: string): Promise<{ success: boolean }> {
    const response = await api.delete<{ success: boolean }>(`/tasks/${id}`);
    return response.data;
  },
};
