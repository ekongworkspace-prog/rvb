
import mongoose, {
  Schema,
  Types,
  type Model,
} from "mongoose";

export type ChallengeParticipantSide =
  | "BACK"
  | "OPPOSE";

export type ChallengeParticipantStatus =
  | "ACTIVE"
  | "WON"
  | "LOST"
  | "REFUNDED";

export interface ChallengeParticipant {
  challengeId: Types.ObjectId;
  userId: string;

  side: ChallengeParticipantSide;
  amount: number;

  status: ChallengeParticipantStatus;

  idempotencyKey: string;

  walletTransactionId: Types.ObjectId;

  createdAt: Date;
  updatedAt: Date;
}

const challengeParticipantSchema =
  new Schema<ChallengeParticipant>(
    {
      challengeId: {
        type: Schema.Types.ObjectId,
        ref: "Challenge",
        required: true,
      },

      userId: {
        type: String,
        required: true,
      },
      idempotencyKey: {
        type: String,
        required: true,
      },

      side: {
        type: String,
        enum: ["BACK", "OPPOSE"],
        required: true,
      },

      amount: {
        type: Number,
        required: true,
        min: 1,
        validate: {
          validator: Number.isSafeInteger,
          message: "Participant stake must be a safe integer",
        },
      },

      status: {
        type: String,
        enum: [
          "ACTIVE",
          "WON",
          "LOST",
          "REFUNDED",
        ],
        default: "ACTIVE",
        required: true,
      },

      walletTransactionId: {
        type: Schema.Types.ObjectId,
        ref: "WalletTransaction",
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

// One participation per user per challenge.
challengeParticipantSchema.index(
  { challengeId: 1, userId: 1 },
  { unique: true }
);

challengeParticipantSchema.index({
  userId: 1,
  createdAt: -1,
});

challengeParticipantSchema.index(
  { userId: 1, idempotencyKey: 1 },
  { unique: true }
);

challengeParticipantSchema.index({
  challengeId: 1,
  side: 1,
});

export const ChallengeParticipantModel:
  Model<ChallengeParticipant> =
  mongoose.models.ChallengeParticipant ||
  mongoose.model<ChallengeParticipant>(
    "ChallengeParticipant",
    challengeParticipantSchema
  );
