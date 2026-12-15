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

export type ChallengeParticipantSide = "BACK" | "OPPOSE";

export type ChallengeParticipantStatus =
  | "ACTIVE"
  | "WON"
  | "LOST"
  | "REFUNDED";

export interface Challenge {
  _id: string;
  creatorId: string;
  fixtureId: string;

  fixture: {
    homeTeamId: string;
    homeTeamName: string;
    homeTeamBadge?: string;
    awayTeamId: string;
    awayTeamName: string;
    awayTeamBadge?: string;
    leagueName?: string;
    leagueLogo?: string;
    kickoffUtc: string;
    homeTeamScore?: string | null;
    awayTeamScore?: string | null;
    matchMinute?: string | null;
    matchStatus: string;
  };

  market: ChallengeMarket;
  selection: ChallengeSelection;
  selectionLabel: string;

  creatorStake: number;
  matchedStake: number;
  unmatchedStake: number;

  status: ChallengeStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ChallengeResponse {
  success: boolean;
  message: string;
  data: Challenge;
}

export interface CreateChallengePayload {
  fixtureId: string;
  market: ChallengeMarket;
  selection: ChallengeSelection;
  stake: number;
}

export interface OpposeChallengePayload {
  stake: number;
}

export interface ChallengesListResponse {
  success: boolean;
  message: string;
  data: {
    challenges: Challenge[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export interface GetChallengesParams {
  page?: number;
  limit?: number;
  status?: ChallengeStatus;
  market?: ChallengeMarket;
  fixtureId?: string;
}


export interface MyStake {
  _id: string;
  challengeId: string;
  userId: string;
  side: ChallengeParticipantSide;
  amount: number;
  status: ChallengeParticipantStatus;
  idempotencyKey: string;
  walletTransactionId: string;
  createdAt: string;
  updatedAt: string;
  challenge: Challenge | null;
}

export interface MyStakesResponse {
  success: boolean;
  message: string;
  data: {
    stakes: MyStake[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export interface GetMyStakesParams {
  page?: number;
  limit?: number;
}
