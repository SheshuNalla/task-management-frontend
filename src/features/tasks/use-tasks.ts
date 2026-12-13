import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { tasksApi } from "./tasks.api";
import type { CreateTaskPayload, TaskStatus } from "./tasks.types";

export function useTasks() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: tasksApi.getTasks,
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTaskPayload) =>
      tasksApi.createTask(payload),

    onSuccess: () => {
      toast.success("Task created successfully");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },

    onError: () => {
      toast.error("Failed to create task. Please try again.");
    },
  });
}
export function useUpdateTaskStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      status,
    }: {
      taskId: string;
      status: TaskStatus;
    }) => tasksApi.updateTaskStatus(taskId, { status }),

    onSuccess: () => {
      toast.success("Task status updated");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },

    onError: () => {
      toast.error("Failed to update task status");
    },
  });
}
export function useAssignTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      assignedTo,
    }: {
      taskId: string;
      assignedTo: string;
    }) => tasksApi.assignTask(taskId, { assignedTo }),

    onSuccess: () => {
      toast.success("Task reassigned successfully");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },

    onError: () => {
      toast.error("Failed to reassign task");
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tasksApi.deleteTask,

    onSuccess: () => {
      toast.success("Task deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },

    onError: () => {
      toast.error("Failed to delete task");
    },
  });
}