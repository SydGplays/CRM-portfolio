import { Request, Response } from "express";
import { dashboardService } from "../services/dashboard.service.js";
import prisma from "../config/prisma.js";

export const dashboardController = {
  async getStats(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });

      const stats = await dashboardService.getStats(userId, user?.role || "USER");

      res.json({ success: true, data: stats });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to fetch stats",
      });
    }
  },
};
