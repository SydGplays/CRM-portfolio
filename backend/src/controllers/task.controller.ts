import { Request, Response } from "express";
import { taskService } from "../services/task.service.js";

export const taskController = {
  async getTasks(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const { completed } = req.query;

      let completedFilter: boolean | undefined;
      if (completed === "true") {
        completedFilter = true;
      } else if (completed === "false") {
        completedFilter = false;
      }

      const tasks = await taskService.getTasks(userId, completedFilter);

      res.json({ success: true, data: tasks });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to fetch tasks",
      });
    }
  },

  async getTaskById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;

      const task = await taskService.getTaskById(id, userId);

      res.json({ success: true, data: task });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to fetch task",
      });
    }
  },

  async createTask(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const { title, description, dueDate, completed } = req.body;

      if (!title || !dueDate) {
        res.status(400).json({
          success: false,
          message: "Missing required fields",
        });
        return;
      }

      const task = await taskService.createTask(userId, {
        title,
        description,
        dueDate,
        completed,
      });

      res.status(201).json({ success: true, data: task });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to create task",
      });
    }
  },

  async updateTask(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;

      const task = await taskService.updateTask(id, userId, req.body);

      res.json({ success: true, data: task });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to update task",
      });
    }
  },

  async deleteTask(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;

      await taskService.deleteTask(id, userId);

      res.json({ success: true, message: "Task deleted successfully" });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to delete task",
      });
    }
  },
};
