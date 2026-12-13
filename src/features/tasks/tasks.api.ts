import { api } from "@/lib/axios";

import type {
  ApiResponse,
  Task,
  CreateTaskPayload,
  AssignTaskPayload,
  UpdateTaskStatusPayload,
} from "./tasks.types";

export const tasksApi = {
  async getTasks(): Promise<Task[]> {
    const response = await api.get<ApiResponse<Task[]>>("/tasks");
    return response.data.data;
  },

  async createTask(payload: CreateTaskPayload): Promise<Task> {
    const response = await api.post<ApiResponse<Task>>("/tasks", payload);
    return response.data.data;
  },

  async assignTask(
    taskId: string,
    payload: AssignTaskPayload,
  ): Promise<Task> {
    const response = await api.patch<ApiResponse<Task>>(
      `/tasks/${taskId}/assign`,
      payload,
    );
    return response.data.data;
  },

  async updateTaskStatus(
    taskId: string,
    payload: UpdateTaskStatusPayload,
  ): Promise<Task> {
    const response = await api.patch<ApiResponse<Task>>(
      `/tasks/${taskId}/status`,
      payload,
    );
    return response.data.data;
  },

  async deleteTask(taskId: string): Promise<void> {
    await api.delete(`/tasks/${taskId}`);
  },
};