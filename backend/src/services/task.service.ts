import prisma from "../config/prisma.js";

export const taskService = {
  async getTasks(userId: string, completed?: boolean) {
    const where: any = { userId };

    if (completed !== undefined) {
      where.completed = completed;
    }

    return await prisma.task.findMany({
      where,
      orderBy: { dueDate: "asc" },
    });
  },

  async getTaskById(taskId: string, userId: string) {
    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) {
      throw { status: 404, message: "Task not found" };
    }

    if (task.userId !== userId) {
      throw { status: 403, message: "You don't have permission to view this task" };
    }

    return task;
  },

  async createTask(
    userId: string,
    data: {
      title: string;
      description?: string;
      dueDate: string;
      completed?: boolean;
    }
  ) {
    return await prisma.task.create({
      data: {
        ...data,
        dueDate: new Date(data.dueDate),
        userId,
      },
    });
  },

  async updateTask(
    taskId: string,
    userId: string,
    data: Partial<{
      title: string;
      description: string;
      dueDate: string;
      completed: boolean;
    }>
  ) {
    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) {
      throw { status: 404, message: "Task not found" };
    }

    if (task.userId !== userId) {
      throw { status: 403, message: "You don't have permission to update this task" };
    }

    const updateData: any = { ...data };
    if (data.dueDate) {
      updateData.dueDate = new Date(data.dueDate);
    }

    return await prisma.task.update({
      where: { id: taskId },
      data: updateData,
    });
  },

  async deleteTask(taskId: string, userId: string) {
    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) {
      throw { status: 404, message: "Task not found" };
    }

    if (task.userId !== userId) {
      throw { status: 403, message: "You don't have permission to delete this task" };
    }

    return await prisma.task.delete({ where: { id: taskId } });
  },
};
