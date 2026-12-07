import express from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttp from "pino-http";

import { env } from "./config/env.js";

import { errorMiddleware } from "./middlewares/error.middleware.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";

import fixtureRoutes from "./routes/fixture.routes.js";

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

// Body parsing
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

// Application routes will be registered here.
app.use(
  `${env.API_PREFIX}/fixtures`,
  fixtureRoutes
);

// 404 handler
app.use(notFoundMiddleware);

// Global error handler
app.use(errorMiddleware);

export default app;