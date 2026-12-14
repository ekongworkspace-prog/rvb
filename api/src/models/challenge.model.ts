
import mongoose, {
  Schema,
  type Model,
  type Types,
} from "mongoose";

export type ChallengeMarket =
  | "full-time"
  | "half-time"
  | "total-goals"
  | "both-score";

export type ChallengeSelection =
  | "home"
  | "draw"
  | "away"
  | "over"
  | "under"
  | "yes"
  | "no";

export type ChallengeStatus =
  | "OPEN"
  | "FULLY_MATCHED"
  | "CANCELLED"
  | "SETTLED";

export interface ChallengeFixture {
  homeTeamId: string;
  homeTeamName: string;
  homeTeamBadge?: string;
  awayTeamId: string;
  awayTeamName: string;
  awayTeamBadge?: string;
  leagueName?: string;
  leagueLogo?: string;
  kickoffUtc: Date;

  homeTeamScore?: string | null;
  awayTeamScore?: string | null;
  matchMinute?: string | null;
  matchStatus: string;
}

export interface Challenge {
  creatorId: string;
  fixtureId: string;
  fixture: ChallengeFixture;

  market: ChallengeMarket;
  selection: ChallengeSelection;
  selectionLabel: string;

  idempotencyKey: string;

  creatorStake: number;
  matchedStake: number;
  unmatchedStake: number;

  status: ChallengeStatus;

  createdAt: Date;
  updatedAt: Date;
}

const challengeFixtureSchema =
  new Schema<ChallengeFixture>(
    {
      homeTeamId: {
        type: String,
        required: true,
      },

      homeTeamScore: String,
      awayTeamScore: String,
      matchMinute: String,

      matchStatus: {
        type: String,
        required: true,
      },
      homeTeamName: {
        type: String,
        required: true,
      },
      homeTeamBadge: String,

      awayTeamId: {
        type: String,
        required: true,
      },
      awayTeamName: {
        type: String,
        required: true,
      },
      awayTeamBadge: String,

      leagueName: String,
      leagueLogo: String,

      kickoffUtc: {
        type: Date,
        required: true,
      },
    },
    { _id: false }
  );

const challengeSchema = new Schema<Challenge>(
  {
    creatorId: {
      type: String,
      required: true,
      index: true,
    },

    fixtureId: {
      type: String,
      required: true,
      index: true,
    },

    fixture: {
      type: challengeFixtureSchema,
      required: true,
    },

    market: {
      type: String,
      enum: [
        "full-time",
        "half-time",
        "total-goals",
        "both-score",
      ],
      required: true,
    },

    selection: {
      type: String,
      enum: [
        "home",
        "draw",
        "away",
        "over",
        "under",
        "yes",
        "no",
      ],
      required: true,
    },

    selectionLabel: {
      type: String,
      required: true,
      trim: true,
    },

    creatorStake: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isSafeInteger,
        message: "Creator stake must be a safe integer",
      },
    },

    matchedStake: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Matched stake must be a safe integer",
      },
    },
    idempotencyKey: {
      type: String,
      required: true,
    },

    unmatchedStake: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Unmatched stake must be a safe integer",
      },
    },

    status: {
      type: String,
      enum: [
        "OPEN",
        "FULLY_MATCHED",
        "CANCELLED",
        "SETTLED",
      ],
      default: "OPEN",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

challengeSchema.index({
  status: 1,
  createdAt: -1,
});

challengeSchema.index({
  fixtureId: 1,
  status: 1,
});

challengeSchema.index(
  { creatorId: 1, idempotencyKey: 1 },
  { unique: true }
);

export const ChallengeModel: Model<Challenge> =
  mongoose.models.Challenge ||
  mongoose.model<Challenge>("Challenge", challengeSchema);
