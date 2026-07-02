import { LeadStage } from "@prisma/client";
import prisma from "../config/prisma.js";

export const leadService = {
  async getLeads(userId: string, userRole: string, stage?: LeadStage) {
    const where: any = {};

    if (stage) {
      where.stage = stage;
    }

    if (userRole === "USER") {
      where.client = { ownerId: userId };
    }

    return await prisma.lead.findMany({
      where,
      include: { client: true },
      orderBy: { createdAt: "desc" },
    });
  },

  async getLeadById(leadId: string, userId: string, userRole: string) {
    const lead = await prisma.lead.findUnique({
      where: { id: leadId },
      include: { client: true },
    });

    if (!lead) {
      throw { status: 404, message: "Lead not found" };
    }

    if (userRole === "USER" && lead.client.ownerId !== userId) {
      throw { status: 403, message: "You don't have permission to view this lead" };
    }

    return lead;
  },

  async createLead(
    userId: string,
    userRole: string,
    data: {
      title: string;
      value: number;
      stage?: LeadStage;
      probability?: number;
      clientId: string;
    }
  ) {
    const client = await prisma.client.findUnique({
      where: { id: data.clientId },
    });

    if (!client) {
      throw { status: 404, message: "Client not found" };
    }

    if (userRole === "USER" && client.ownerId !== userId) {
      throw { status: 403, message: "You don't have permission to create leads for this client" };
    }

    return await prisma.lead.create({
      data: {
        title: data.title,
        value: data.value,
      stage: data.stage || LeadStage.NEW,
        probability: data.probability || 0,
        clientId: data.clientId,
      },
      include: { client: true },
    });
  },

  async updateLead(
    leadId: string,
    userId: string,
    userRole: string,
    data: Partial<{
      title: string;
      value: number;
      stage: LeadStage;
      probability: number;
    }>
  ) {
    const lead = await prisma.lead.findUnique({
      where: { id: leadId },
      include: { client: true },
    });

    if (!lead) {
      throw { status: 404, message: "Lead not found" };
    }

    if (userRole === "USER" && lead.client.ownerId !== userId) {
      throw { status: 403, message: "You don't have permission to update this lead" };
    }

    return await prisma.lead.update({
      where: { id: leadId },
      data,
      include: { client: true },
    });
  },

  async deleteLead(leadId: string, userId: string, userRole: string) {
    const lead = await prisma.lead.findUnique({
      where: { id: leadId },
      include: { client: true },
    });

    if (!lead) {
      throw { status: 404, message: "Lead not found" };
    }

    if (userRole === "USER" && lead.client.ownerId !== userId) {
      throw { status: 403, message: "You don't have permission to delete this lead" };
    }

    return await prisma.lead.delete({ where: { id: leadId } });
  },
};
