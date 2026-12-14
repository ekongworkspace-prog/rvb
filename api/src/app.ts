
import express from "express";
import cors from "cors";
import helmet from "helmet";
import {pinoHttp} from "pino-http";
import { toNodeHandler } from "better-auth/node";

import { env } from "./config/env.js";
import { createAuth } from "./config/auth.js";

import { errorMiddleware } from "./middlewares/error.middleware.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { requireAuth } from "./middlewares/auth.middleware.js";

import fixtureRoutes from "./routes/fixture.routes.js";

import { createWalletRoutes } from "./routes/wallet.routes.js";
import { createChallengeRoutes } from "./routes/challenge.routes.js";

type Auth = ReturnType<typeof createAuth>;

export const createApp = (auth: Auth) => {
  const app = express();

  // Security
  app.use(helmet());

  // CORS
  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true,
    })
  );

  // Request logging
  app.use(pinoHttp());

  // Better Auth handler
  app.all("/api/auth/*splat", toNodeHandler(auth));

  // Body parsing (after Better Auth)
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));

  // Health check
  app.get(`${env.API_PREFIX}/health`, (req, res) => {
    res.status(200).json({
      success: true,
      message: "Football API is running",
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    });
  });

  app.get(
  `${env.API_PREFIX}/auth/me`,
  requireAuth(auth),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Authenticated user retrieved successfully",
      data: {
        user: req.auth!.user,
      },
    });
  }
);

  // Fixture routes
  app.use(`${env.API_PREFIX}/fixtures`, fixtureRoutes);

  // Wallet routes
  app.use(
  `${env.API_PREFIX}/wallet`,
  createWalletRoutes(auth)
);

// Challenge routes 
// Challenge routes
app.use(
  `${env.API_PREFIX}/challenges`,
  createChallengeRoutes(auth)
);

  // 404 handler
  app.use(notFoundMiddleware);

  // Global error handler
  app.use(errorMiddleware);

  return app;
};
