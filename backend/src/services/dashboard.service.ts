import prisma from "../config/prisma.js";

export const dashboardService = {
  async getStats(userId: string, userRole: string) {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const clientWhere = userRole === "USER" ? { ownerId: userId } : {};

    const totalClients = await prisma.client.count({ where: clientWhere });

    const activeClients = await prisma.client.count({
      where: { ...clientWhere, status: "ACTIVE" },
    });

    const leadWhere = userRole === "USER" ? { client: { ownerId: userId } } : {};

    const allLeads = await prisma.lead.findMany({
      where: leadWhere,
    });

    const openLeads = allLeads.filter((lead) => !["WON", "LOST"].includes(lead.stage))
      .length;

    const wonLeads = allLeads.filter((lead) => lead.stage === "WON").length;

    const pipelineValue = allLeads
      .filter((lead) => !["WON", "LOST"].includes(lead.stage))
      .reduce((sum, lead) => sum + lead.value, 0);

    const userTasks = await prisma.task.findMany({
      where: { userId },
    });

    const pendingTasks = userTasks.filter((task) => !task.completed).length;

    const overdueTasks = userTasks.filter(
      (task) => !task.completed && new Date(task.dueDate) < now
    ).length;

    const clientsThisMonth = await prisma.client.count({
      where: {
        ...clientWhere,
        createdAt: { gte: monthStart },
      },
    });

    return {
      totalClients,
      activeClients,
      openLeads,
      wonLeads,
      pipelineValue,
      pendingTasks,
      overdueTasks,
      clientsThisMonth,
    };
  },
};
