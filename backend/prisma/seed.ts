import { ClientStatus, LeadStage, PrismaClient, Role } from "@prisma/client";
import { hashPassword } from "../src/utils/hashPassword.js";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...\n");

  try {
    await prisma.note.deleteMany();
    await prisma.lead.deleteMany();
    await prisma.task.deleteMany();
    await prisma.client.deleteMany();
    await prisma.user.deleteMany();

    const admin = await prisma.user.create({
      data: {
        name: "Admin User",
        email: "admin@clientflow.com",
        password: await hashPassword("Admin12345"),
        role: Role.ADMIN,
      },
    });
    console.log("Admin created: admin@clientflow.com");

    const user = await prisma.user.create({
      data: {
        name: "Regular User",
        email: "user@clientflow.com",
        password: await hashPassword("User12345"),
        role: Role.USER,
      },
    });
    console.log("User created: user@clientflow.com\n");

    const clients = await Promise.all([
      prisma.client.create({
        data: {
          name: "Acme Corporation",
          company: "Acme Inc",
          email: "contact@acme.com",
          phone: "(555) 123-4567",
          status: ClientStatus.ACTIVE,
          source: "Referral",
          notes: "VIP client, handle with care",
          ownerId: admin.id,
        },
      }),
      prisma.client.create({
        data: {
          name: "TechStart Ventures",
          company: "TechStart",
          email: "hello@techstart.com",
          phone: "(555) 234-5678",
          status: ClientStatus.ACTIVE,
          source: "LinkedIn",
          notes: "Interested in enterprise solution",
          ownerId: user.id,
        },
      }),
      prisma.client.create({
        data: {
          name: "Global Industries Ltd",
          company: "Global Industries",
          email: "sales@globalind.com",
          phone: "(555) 345-6789",
          status: ClientStatus.PROSPECT,
          source: "Cold Call",
          notes: "Requires follow-up next week",
          ownerId: admin.id,
        },
      }),
    ]);
    console.log("3 sample clients created\n");

    await Promise.all([
      prisma.lead.create({
        data: {
          title: "Enterprise License Deal",
          value: 50000,
          stage: LeadStage.PROPOSAL,
          probability: 75,
          clientId: clients[0].id,
        },
      }),
      prisma.lead.create({
        data: {
          title: "Standard Package",
          value: 15000,
          stage: LeadStage.NEGOTIATION,
          probability: 60,
          clientId: clients[1].id,
        },
      }),
      prisma.lead.create({
        data: {
          title: "Initial Assessment",
          value: 5000,
          stage: LeadStage.NEW,
          probability: 30,
          clientId: clients[2].id,
        },
      }),
      prisma.lead.create({
        data: {
          title: "Upsell: Premium Support",
          value: 8000,
          stage: LeadStage.WON,
          probability: 100,
          clientId: clients[0].id,
        },
      }),
    ]);
    console.log("4 sample leads created\n");

    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    await Promise.all([
      prisma.task.create({
        data: {
          title: "Follow up with Acme",
          description: "Call to discuss proposal",
          dueDate: tomorrow,
          completed: false,
          userId: admin.id,
        },
      }),
      prisma.task.create({
        data: {
          title: "Prepare contract for TechStart",
          description: "Review terms and prepare final version",
          dueDate: nextWeek,
          completed: false,
          userId: user.id,
        },
      }),
      prisma.task.create({
        data: {
          title: "Send thank you email",
          description: "Send follow-up email to Global Industries",
          dueDate: now,
          completed: true,
          userId: admin.id,
        },
      }),
    ]);
    console.log("3 sample tasks created\n");

    await Promise.all([
      prisma.note.create({
        data: {
          content: "Client prefers email communication",
          clientId: clients[0].id,
        },
      }),
      prisma.note.create({
        data: {
          content: "Budget approved for Q1 2024",
          clientId: clients[1].id,
        },
      }),
    ]);
    console.log("2 sample notes created\n");

    console.log("Database seed completed successfully!\n");
    console.log("Demo Credentials:");
    console.log("  Admin: admin@clientflow.com / Admin12345");
    console.log("  User:  user@clientflow.com / User12345\n");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
