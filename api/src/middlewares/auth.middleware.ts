
import type { Request, Response, NextFunction } from "express";
import type { createAuth } from "../config/auth.js";

import { ApiError } from "../utils/api-error.js";

type Auth = ReturnType<typeof createAuth>;

export const requireAuth =
  (auth: Auth) =>
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const headers = new Headers();

      // Forward the Better Auth session cookie.
      if (req.headers.cookie) {
        headers.set("cookie", req.headers.cookie);
      }

      const session = await auth.api.getSession({
        headers,
      });

      if (!session) {
        throw new ApiError(401, "Authentication required");
      }

      req.auth = {
        user: session.user,
        session: session.session,
      };

      next();
    } catch (error) {
      next(error);
    }
  };
