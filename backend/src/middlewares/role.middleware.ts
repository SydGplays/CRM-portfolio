import { Request, Response, NextFunction } from "express";
import prisma from "../config/prisma.js";

export const roleMiddleware = (allowedRoles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        res.status(401).json({ success: false, message: "Unauthorized" });
        return;
      }

      const user = await prisma.user.findUnique({
        where: { id: req.userId },
      });

      if (!user || !allowedRoles.includes(user.role)) {
        res.status(403).json({ success: false, message: "Forbidden: insufficient permissions" });
        return;
      }

      next();
    } catch (error) {
      res.status(500).json({ success: false, message: "Server error" });
    }
  };
};
