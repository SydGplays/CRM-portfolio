export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  dueDate: string;
  completed?: boolean;
}

export interface UpdateTaskRequest extends Partial<CreateTaskRequest> {}

export interface TasksResponse {
  success: boolean;
  data?: Task[];
  message?: string;
}
