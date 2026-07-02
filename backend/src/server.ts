import app from "./app.js";
import { config } from "./config/env.js";
import prisma from "./config/prisma.js";

const PORT = config.server.port;

const startServer = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log("Database connected successfully");

    app.listen(PORT, () => {
      console.log(`\nServer running at http://localhost:${PORT}`);
      console.log(`API Base URL: http://localhost:${PORT}/api`);
      console.log(`Health Check: http://localhost:${PORT}/health\n`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

process.on("SIGINT", async () => {
  console.log("\n\nShutting down gracefully...");
  await prisma.$disconnect();
  process.exit(0);
});

startServer();
