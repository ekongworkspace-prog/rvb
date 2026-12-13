
import mongoose, { Schema, type Model } from "mongoose";

export interface Wallet {
  userId: string;
  balance: number;
  lockedBalance: number;
  currency: "NGN";
  createdAt: Date;
  updatedAt: Date;
}

const walletSchema = new Schema<Wallet>(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    balance: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Wallet balance must be a safe integer",
      },
    },

    lockedBalance: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Locked balance must be a safe integer",
      },
    },

    currency: {
      type: String,
      enum: ["NGN", "USD", "EUR"],
      default: "NGN",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const WalletModel: Model<Wallet> =
  mongoose.models.Wallet ||
  mongoose.model<Wallet>("Wallet", walletSchema);
