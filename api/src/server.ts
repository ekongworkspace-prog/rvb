
import { env } from "./config/env.js";
import {
  connectDatabase,
  disconnectDatabase,
} from "./config/database.js";

import { createAuth } from "./config/auth.js";
import { createApp } from "./app.js";

const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDatabase();

    // Initialize Better Auth after the database connection
    const auth = createAuth();

    // Create Express application
    const app = createApp(auth);

    const server = app.listen(env.PORT, () => {
      console.log(
        `RivalBet API running on http://localhost:${env.PORT}`
      );
    });

    const shutdown = async (signal: string) => {
      console.log(`${signal} received. Shutting down...`);

      server.close(async () => {
        await disconnectDatabase();
        process.exit(0);
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
