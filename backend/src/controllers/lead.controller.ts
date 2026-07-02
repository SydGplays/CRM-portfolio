import { Request, Response } from "express";
import { LeadStage } from "@prisma/client";
import { leadService } from "../services/lead.service.js";
import prisma from "../config/prisma.js";

const isLeadStage = (value: unknown): value is LeadStage =>
  typeof value === "string" && Object.values(LeadStage).includes(value as LeadStage);

export const leadController = {
  async getLeads(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });
      const { stage } = req.query;

      if (stage && !isLeadStage(stage)) {
        res.status(400).json({ success: false, message: "Invalid lead stage" });
        return;
      }

      const leads = await leadService.getLeads(
        userId,
        user?.role || "USER",
        stage as LeadStage | undefined
      );

      res.json({ success: true, data: leads });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to fetch leads",
      });
    }
  },

  async getLeadById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });

      const lead = await leadService.getLeadById(id, userId, user?.role || "USER");

      res.json({ success: true, data: lead });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to fetch lead",
      });
    }
  },

  async createLead(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });
      const { title, value, stage, probability, clientId } = req.body;

      if (!title || !value || !clientId) {
        res.status(400).json({
          success: false,
          message: "Missing required fields",
        });
        return;
      }

      if (stage && !isLeadStage(stage)) {
        res.status(400).json({ success: false, message: "Invalid lead stage" });
        return;
      }

      const lead = await leadService.createLead(userId, user?.role || "USER", {
        title,
        value,
        stage,
        probability,
        clientId,
      });

      res.status(201).json({ success: true, data: lead });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to create lead",
      });
    }
  },

  async updateLead(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });

      if (req.body.stage && !isLeadStage(req.body.stage)) {
        res.status(400).json({ success: false, message: "Invalid lead stage" });
        return;
      }

      const lead = await leadService.updateLead(
        id,
        userId,
        user?.role || "USER",
        req.body
      );

      res.json({ success: true, data: lead });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to update lead",
      });
    }
  },

  async deleteLead(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });

      await leadService.deleteLead(id, userId, user?.role || "USER");

      res.json({ success: true, message: "Lead deleted successfully" });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to delete lead",
      });
    }
  },
};
