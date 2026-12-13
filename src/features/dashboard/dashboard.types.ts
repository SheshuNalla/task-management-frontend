export interface DashboardStats {
  totalTasks: number;
  backlog: number;
  pending: number;
  completed: number;
}

export interface DashboardApiResponse {
  success: boolean;
  message: string;
  data: DashboardStats;
}