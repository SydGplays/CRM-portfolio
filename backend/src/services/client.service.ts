import { ClientStatus } from "@prisma/client";
import prisma from "../config/prisma.js";

export const clientService = {
  async getClients(userId: string, userRole: string, search?: string, status?: ClientStatus) {
    const where: any = {};

    if (userRole === "USER") {
      where.ownerId = userId;
    }

    if (status) {
      where.status = status;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { company: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ];
    }

    return await prisma.client.findMany({
      where,
      include: { leads: true },
      orderBy: { createdAt: "desc" },
    });
  },

  async getClientById(clientId: string, userId: string, userRole: string) {
    const client = await prisma.client.findUnique({
      where: { id: clientId },
      include: { leads: true, clientNotes: true },
    });

    if (!client) {
      throw { status: 404, message: "Client not found" };
    }

    // Check permissions
    if (userRole === "USER" && client.ownerId !== userId) {
      throw { status: 403, message: "You don't have permission to view this client" };
    }

    return client;
  },

  async createClient(
    userId: string,
    data: {
      name: string;
      company: string;
      email: string;
      phone: string;
      status?: ClientStatus;
      source?: string;
      notes?: string;
    }
  ) {
    return await prisma.client.create({
      data: {
        ...data,
        ownerId: userId,
      },
    });
  },

  async updateClient(
    clientId: string,
    userId: string,
    userRole: string,
    data: Partial<{
      name: string;
      company: string;
      email: string;
      phone: string;
      status: ClientStatus;
      source: string;
      notes: string;
    }>
  ) {
    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) {
      throw { status: 404, message: "Client not found" };
    }

    if (userRole === "USER" && client.ownerId !== userId) {
      throw { status: 403, message: "You don't have permission to update this client" };
    }

    return await prisma.client.update({
      where: { id: clientId },
      data,
    });
  },

  async deleteClient(clientId: string, userId: string, userRole: string) {
    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) {
      throw { status: 404, message: "Client not found" };
    }

    if (userRole === "USER" && client.ownerId !== userId) {
      throw { status: 403, message: "You don't have permission to delete this client" };
    }

    return await prisma.client.delete({ where: { id: clientId } });
  },

  async createClientNote(clientId: string, userId: string, userRole: string, content: string) {
    const client = await prisma.client.findUnique({ where: { id: clientId } });
    if (!client) {
      throw { status: 404, message: "Client not found" };
    }

    if (userRole === "USER" && client.ownerId !== userId) {
      throw { status: 403, message: "You don't have permission to update this client" };
    }

    return await prisma.note.create({
      data: {
        clientId,
        content,
      },
    });
  },
};
