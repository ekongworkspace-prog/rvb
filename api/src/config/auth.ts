import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import mongoose from "mongoose";

import { env } from "./env.js";
import { WalletModel } from "../models/wallet.model.js";

export const createAuth = () => {
  const client = mongoose.connection.getClient();
  const db = client.db(env.MONGODB_DATABASE);

  return betterAuth({
    database: mongodbAdapter(db, { client }),

    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,

    trustedOrigins: [env.FRONTEND_URL],

    emailAndPassword: {
      enabled: true,
    },

    socialProviders: {
      google: {
        clientId: env.GOOGLE_CLIENT_ID!,
        clientSecret: env.GOOGLE_CLIENT_SECRET!,
      },
    },
    databaseHooks: {
      user: {
        create: {
          after: async (user) => {
            await WalletModel.updateOne(
              { userId: user.id },
              {
                $setOnInsert: {
                  userId: user.id,
                  balance: 0,
                  lockedBalance: 0,
                  currency: "NGN",
                },
              },
              { upsert: true }
            );
          },
        },
      },

    },
  });
};