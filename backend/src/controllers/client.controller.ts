import { Request, Response } from "express";
import { ClientStatus } from "@prisma/client";
import { clientService } from "../services/client.service.js";
import prisma from "../config/prisma.js";

const isClientStatus = (value: unknown): value is ClientStatus =>
  typeof value === "string" && Object.values(ClientStatus).includes(value as ClientStatus);

export const clientController = {
  async getClients(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });

      const { search, status } = req.query;
      if (status && !isClientStatus(status)) {
        res.status(400).json({ success: false, message: "Invalid client status" });
        return;
      }

      const clients = await clientService.getClients(
        userId,
        user?.role || "USER",
        search as string,
        status as ClientStatus | undefined
      );

      res.json({ success: true, data: clients });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to fetch clients",
      });
    }
  },

  async getClientById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });

      const client = await clientService.getClientById(
        id,
        userId,
        user?.role || "USER"
      );

      res.json({ success: true, data: client });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to fetch client",
      });
    }
  },

  async createClient(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.userId!;
      const { name, company, email, phone, status, source, notes } = req.body;

      if (!name || !company || !email || !phone) {
        res.status(400).json({
          success: false,
          message: "Missing required fields",
        });
        return;
      }

      if (status && !isClientStatus(status)) {
        res.status(400).json({ success: false, message: "Invalid client status" });
        return;
      }

      const client = await clientService.createClient(userId, {
        name,
        company,
        email,
        phone,
        status,
        source,
        notes,
      });

      res.status(201).json({ success: true, data: client });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to create client",
      });
    }
  },

  async updateClient(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });

      if (req.body.status && !isClientStatus(req.body.status)) {
        res.status(400).json({ success: false, message: "Invalid client status" });
        return;
      }

      const client = await clientService.updateClient(
        id,
        userId,
        user?.role || "USER",
        req.body
      );

      res.json({ success: true, data: client });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to update client",
      });
    }
  },

  async deleteClient(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });

      await clientService.deleteClient(id, userId, user?.role || "USER");

      res.json({ success: true, message: "Client deleted successfully" });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to delete client",
      });
    }
  },

  async createClientNote(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { content } = req.body;
      const userId = req.userId!;
      const user = await prisma.user.findUnique({ where: { id: userId } });

      if (!content) {
        res.status(400).json({ success: false, message: "Note content is required" });
        return;
      }

      const note = await clientService.createClientNote(
        id,
        userId,
        user?.role || "USER",
        content
      );

      res.status(201).json({ success: true, data: note });
    } catch (error: any) {
      res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to create client note",
      });
    }
  },
};
