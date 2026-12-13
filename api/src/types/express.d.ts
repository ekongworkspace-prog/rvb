
import type { createAuth } from "../config/auth.js";

type Auth = ReturnType<typeof createAuth>;

type AuthSession = NonNullable<
  Awaited<ReturnType<Auth["api"]["getSession"]>>
>;

declare global {
  namespace Express {
    interface Request {
      auth?: {
        user: AuthSession["user"];
        session: AuthSession["session"];
      };
    }
  }
}

export {};
