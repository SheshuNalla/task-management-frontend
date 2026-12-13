export type TaskStatus = "backlog" | "in_progress" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  assignedTo: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  assignedTo: string;
}

export interface AssignTaskPayload {
  assignedTo: string;
}

export interface UpdateTaskStatusPayload {
  status: TaskStatus;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}