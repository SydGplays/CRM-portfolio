import { Request, Response } from "express";
import { authService } from "../services/auth.service.js";

export const authController = {
  async register(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        res.status(400).json({ success: false, message: "Missing required fields" });
        return;
      }

      const result = await authService.register(name, email, password);
      res.status(201).json({ success: true, data: result });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Registration failed",
      });
    }
  },

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ success: false, message: "Missing email or password" });
        return;
      }

      const result = await authService.login(email, password);
      res.json({ success: true, data: result });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Login failed",
      });
    }
  },

  async getMe(req: Request, res: Response): Promise<void> {
    try {
      if (!req.userId) {
        res.status(401).json({ success: false, message: "Unauthorized" });
        return;
      }

      const user = await authService.getUser(req.userId);
      res.json({ success: true, data: user });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to get user",
      });
    }
  },
};
