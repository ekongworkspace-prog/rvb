import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { env } from "../config/env.js";

export const errorMiddleware = (
  error: Error & { statusCode?: number },
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = error.statusCode || 500;

  console.error(error);

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500 && env.NODE_ENV === "production"
        ? "Internal server error"
        : error.message,
    ...(env.NODE_ENV === "development" && {
      stack: error.stack,
    }),
  });
};