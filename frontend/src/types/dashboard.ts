export interface DashboardStats {
  totalClients: number;
  activeClients: number;
  openLeads: number;
  wonLeads: number;
  pipelineValue: number;
  pendingTasks: number;
  overdueTasks: number;
  clientsThisMonth: number;
}

export interface DashboardResponse {
  success: boolean;
  data?: DashboardStats;
  message?: string;
}
