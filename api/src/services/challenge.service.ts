import mongoose from "mongoose";

import {
    ChallengeModel,
    type ChallengeMarket,
    type ChallengeSelection,
    type ChallengeFixture,
} from "../models/challenge.model.js";

import { ChallengeParticipantModel } from "../models/challenge-participant.model.js";

import { walletService } from "./wallet.service.js";
import { fixtureService } from "./fixture.service.js";

import { ApiError } from "../utils/api-error.js";

interface CreateChallengeInput {
    creatorId: string;
    fixtureId: string;
    market: ChallengeMarket;
    selection: ChallengeSelection;
    stake: number;
    idempotencyKey: string;
}

interface OpposeChallengeInput {
    userId: string;
    challengeId: string;
    stake: number;
    idempotencyKey: string;
}

interface GetChallengesInput {
    page: number;
    limit: number;
    status?: "OPEN" | "FULLY_MATCHED" | "CANCELLED" | "SETTLED";
    market?: ChallengeMarket;
    fixtureId?: string;
}

class ChallengeService {
    private validateInput(input: CreateChallengeInput) {
        const {
            fixtureId,
            market,
            selection,
            stake,
            idempotencyKey,
        } = input;

        if (!fixtureId?.trim()) {
            throw new ApiError(400, "Fixture ID is required");
        }

        if (!Number.isSafeInteger(stake) || stake <= 0) {
            throw new ApiError(
                400,
                "Stake must be a positive integer in kobo"
            );
        }

        if (!idempotencyKey?.trim()) {
            throw new ApiError(400, "Idempotency key is required");
        }

        const validSelections: Record<
            ChallengeMarket,
            ChallengeSelection[]
        > = {
            "full-time": ["home", "draw", "away"],
            "half-time": ["home", "draw", "away"],
            "total-goals": ["over", "under"],
            "both-score": ["yes", "no"],
        };

        if (!validSelections[market]?.includes(selection)) {
            throw new ApiError(
                400,
                "Invalid selection for the selected market"
            );
        }
    }

    private validateOpposeInput(input: OpposeChallengeInput) {
        const {
            challengeId,
            stake,
            idempotencyKey,
        } = input;

        if (!mongoose.Types.ObjectId.isValid(challengeId)) {
            throw new ApiError(400, "Invalid challenge ID");
        }

        if (!Number.isSafeInteger(stake) || stake <= 0) {
            throw new ApiError(
                400,
                "Stake must be a positive integer in kobo"
            );
        }

        if (!idempotencyKey?.trim()) {
            throw new ApiError(400, "Idempotency key is required");
        }
    }

    private getSelectionLabel(
        market: ChallengeMarket,
        selection: ChallengeSelection,
        fixture: {
            homeTeamName: string;
            awayTeamName: string;
        }
    ): string {
        const team =
            selection === "home"
                ? fixture.homeTeamName
                : fixture.awayTeamName;

        switch (market) {
            case "full-time":
                if (selection === "draw") return "Full-time draw";
                return `${team} to win`;

            case "half-time":
                if (selection === "draw") return "Half-time draw";
                return `${team} to lead at half-time`;

            case "total-goals":
                return selection === "over"
                    ? "Over 2.5 total goals"
                    : "Under 2.5 total goals";

            case "both-score":
                return selection === "yes"
                    ? "Both teams to score"
                    : "Both teams not to score";
        }
    }

    private validateFixtureStatus(matchStatus: string) {
        const status = matchStatus.trim().toUpperCase();

        const unavailableStatuses = [
            "FINISHED",
            "FT",
            "FULL_TIME",
            "MATCH_FINISHED",
            "AFTER_EXTRA_TIME",
            "AFTER_PENALTIES",
            "CANCELLED",
            "CANCELED",
            "ABANDONED",
            "POSTPONED",
        ];

        if (unavailableStatuses.includes(status)) {
            throw new ApiError(
                400,
                "Challenges are not available for this fixture"
            );
        }
    }

      private createFixtureSnapshot(
    fixture: NonNullable<
        Awaited<ReturnType<typeof fixtureService.getFixtureById>>
    >
): ChallengeFixture {
    const fixtureSnapshot: ChallengeFixture = {
        homeTeamId: fixture.homeTeamId,
        homeTeamName: fixture.homeTeamName,
        homeTeamBadge: fixture.teamHomeBadge,

        awayTeamId: fixture.awayTeamId,
        awayTeamName: fixture.awayTeamName,
        awayTeamBadge: fixture.teamAwayBadge,

        leagueName: fixture.leagueName,
        leagueLogo: fixture.leagueLogo,

        kickoffUtc: new Date(fixture.kickoffUtc),

        homeTeamScore: fixture.homeTeamScore,
        awayTeamScore: fixture.awayTeamScore,
        matchMinute: fixture.matchMinute,
        matchStatus: fixture.matchStatus,
    };

    if (!Number.isFinite(fixtureSnapshot.kickoffUtc.getTime())) {
        throw new ApiError(400, "Fixture kickoff time is invalid");
    }

    return fixtureSnapshot;
}

    async createChallenge(input: CreateChallengeInput) {
        this.validateInput(input);

        const {
            creatorId,
            fixtureId,
            market,
            selection,
            stake,
            idempotencyKey,
        } = input;

        // Check for a previous request using this idempotency key.
        const existingChallenge = await ChallengeModel.findOne({
            creatorId,
            idempotencyKey,
        });

        if (existingChallenge) {
            const sameRequest =
                existingChallenge.fixtureId === fixtureId &&
                existingChallenge.market === market &&
                existingChallenge.selection === selection &&
                existingChallenge.creatorStake === stake;

            if (!sameRequest) {
                throw new ApiError(
                    409,
                    "Idempotency key has already been used for another challenge"
                );
            }

            return existingChallenge;
        }

        // Always retrieve the latest fixture data from the provider.
        const fixture = await fixtureService.getFixtureById(fixtureId);

        if (!fixture) {
            throw new ApiError(404, "Fixture not found");
        }
        this.validateFixtureStatus(fixture.matchStatus);

        // const fixtureSnapshot: ChallengeFixture = {
        //     homeTeamId: fixture.homeTeamId,
        //     homeTeamName: fixture.homeTeamName,
        //     homeTeamBadge: fixture.teamHomeBadge,

        //     awayTeamId: fixture.awayTeamId,
        //     awayTeamName: fixture.awayTeamName,
        //     awayTeamBadge: fixture.teamAwayBadge,

        //     leagueName: fixture.leagueName,
        //     leagueLogo: fixture.leagueLogo,

        //     kickoffUtc: new Date(fixture.kickoffUtc),

        //     homeTeamScore: fixture.homeTeamScore,
        //     awayTeamScore: fixture.awayTeamScore,
        //     matchMinute: fixture.matchMinute,
        //     matchStatus: fixture.matchStatus,
        // };
        const fixtureSnapshot = this.createFixtureSnapshot(fixture);

        if (
            !Number.isFinite(fixtureSnapshot.kickoffUtc.getTime())
        ) {
            throw new ApiError(400, "Fixture kickoff time is invalid");
        }

        const selectionLabel = this.getSelectionLabel(
            market,
            selection,
            fixtureSnapshot
        );

        const session = await mongoose.startSession();

        try {
            let createdChallenge:
                | InstanceType<typeof ChallengeModel>
                | null = null;

            await session.withTransaction(async () => {
                // Recheck inside the transaction to protect against retries.
                const existing =
                    await ChallengeModel.findOne({
                        creatorId,
                        idempotencyKey,
                    }).session(session);

                if (existing) {
                    const sameRequest =
                        existing.fixtureId === fixtureId &&
                        existing.market === market &&
                        existing.selection === selection &&
                        existing.creatorStake === stake;

                    if (!sameRequest) {
                        throw new ApiError(
                            409,
                            "Idempotency key has already been used for another challenge"
                        );
                    }

                    createdChallenge = existing;
                    return;
                }

                // Reserve the creator's stake in the same transaction.
                const reservation =
                    await walletService.reserveInSession(
                        session,
                        creatorId,
                        stake,
                        `challenge:create:${creatorId}:${idempotencyKey}`,
                        "Challenge creator stake reserved"
                    );

                const [challenge] = await ChallengeModel.create(
                    [
                        {
                            creatorId,
                            fixtureId,
                            fixture: fixtureSnapshot,

                            market,
                            selection,
                            selectionLabel,

                            idempotencyKey,

                            creatorStake: stake,
                            matchedStake: 0,
                            unmatchedStake: stake,

                            status: "OPEN",
                        },
                    ],
                    { session }
                );

                await ChallengeParticipantModel.create(
                    [
                        {
                            challengeId: challenge._id,
                            userId: creatorId,
                            side: "BACK",
                            amount: stake,
                            status: "ACTIVE",
                            walletTransactionId: reservation.transaction._id,
                            idempotencyKey: `challenge:create:${creatorId}:${idempotencyKey}`,
                        },
                    ],
                    { session }
                );

                createdChallenge = challenge;
            });

            if (!createdChallenge) {
                throw new ApiError(
                    500,
                    "Unable to create challenge"
                );
            }

            return createdChallenge;
        } finally {
            await session.endSession();
        }
    }

  

    async opposeChallenge(input: OpposeChallengeInput) {
        this.validateOpposeInput(input);

        const {
            userId,
            challengeId,
            stake,
            idempotencyKey,
        } = input;

        const participantIdempotencyKey =
            `challenge:oppose:${userId}:${idempotencyKey}`;

        // Check whether this exact request was already completed.
        const previousParticipation =
            await ChallengeParticipantModel.findOne({
                userId,
                idempotencyKey: participantIdempotencyKey,
            });

        if (previousParticipation) {
            const sameRequest =
                previousParticipation.challengeId.toString() === challengeId &&
                previousParticipation.amount === stake &&
                previousParticipation.side === "OPPOSE";

            if (!sameRequest) {
                throw new ApiError(
                    409,
                    "Idempotency key has already been used for another operation"
                );
            }

            const existingChallenge = await ChallengeModel.findById(
                challengeId
            );

            if (!existingChallenge) {
                throw new ApiError(404, "Challenge not found");
            }

            return existingChallenge;
        }

        // Retrieve the challenge before checking its fixture.
        const initialChallenge = await ChallengeModel.findById(
            challengeId
        );

        if (!initialChallenge) {
            throw new ApiError(404, "Challenge not found");
        }

        // Always check the latest fixture status.
        const fixture = await fixtureService.getFixtureById(
            initialChallenge.fixtureId
        );

        if (!fixture) {
            throw new ApiError(404, "Fixture not found");
        }

        this.validateFixtureStatus(fixture.matchStatus);

        const session = await mongoose.startSession();

        try {
            let opposedChallenge:
                | InstanceType<typeof ChallengeModel>
                | null = null;

            await session.withTransaction(async () => {
                // Check idempotency again inside the transaction.
                const existingParticipation =
                    await ChallengeParticipantModel.findOne({
                        userId,
                        idempotencyKey: participantIdempotencyKey,
                    }).session(session);

                if (existingParticipation) {
                    const sameRequest =
                        existingParticipation.challengeId.toString() === challengeId &&
                        existingParticipation.amount === stake &&
                        existingParticipation.side === "OPPOSE";

                    if (!sameRequest) {
                        throw new ApiError(
                            409,
                            "Idempotency key has already been used for another operation"
                        );
                    }

                    opposedChallenge =
                        await ChallengeModel.findById(
                            challengeId
                        ).session(session);

                    return;
                }

                // A user can participate only once per challenge.
                const existingUserParticipation =
                    await ChallengeParticipantModel.findOne({
                        challengeId,
                        userId,
                    }).session(session);

                if (existingUserParticipation) {
                    throw new ApiError(
                        409,
                        "You have already participated in this challenge"
                    );
                }

                const challenge = await ChallengeModel.findById(
                    challengeId
                ).session(session);

                if (!challenge) {
                    throw new ApiError(404, "Challenge not found");
                }

                if (challenge.status !== "OPEN") {
                    throw new ApiError(
                        400,
                        "This challenge is no longer open"
                    );
                }

                if (challenge.creatorId === userId) {
                    throw new ApiError(
                        400,
                        "You cannot oppose your own challenge"
                    );
                }

                if (stake > challenge.unmatchedStake) {
                    throw new ApiError(
                        400,
                        "Stake exceeds the remaining unmatched amount"
                    );
                }

                const remainingStake =
                    challenge.unmatchedStake - stake;

                // Reserve the opponent's stake.
                const reservation =
                    await walletService.reserveInSession(
                        session,
                        userId,
                        stake,
                        participantIdempotencyKey,
                        "Challenge opposition stake reserved"
                    );

                // Update the challenge atomically.
                const updatedChallenge =
                    await ChallengeModel.findOneAndUpdate(
                        {
                            _id: challenge._id,
                            status: "OPEN",
                            unmatchedStake: { $gte: stake },
                        },
                        {
                            $inc: {
                                matchedStake: stake,
                                unmatchedStake: -stake,
                            },
                            $set: {
                                status:
                                    remainingStake === 0
                                        ? "FULLY_MATCHED"
                                        : "OPEN",
                            },
                        },
                        {
                            new: true,
                            session,
                            runValidators: true,
                        }
                    );

                if (!updatedChallenge) {
                    throw new ApiError(
                        409,
                        "Challenge is no longer available for this stake"
                    );
                }

                // Record the opponent's participation.
                await ChallengeParticipantModel.create(
                    [
                        {
                            challengeId: challenge._id,
                            userId,
                            side: "OPPOSE",
                            amount: stake,
                            status: "ACTIVE",
                            walletTransactionId:
                                reservation.transaction._id,
                            idempotencyKey: participantIdempotencyKey,
                        },
                    ],
                    { session }
                );

                opposedChallenge = updatedChallenge;
            });

            if (!opposedChallenge) {
                throw new ApiError(
                    500,
                    "Unable to oppose challenge"
                );
            }

            return opposedChallenge;
        } finally {
            await session.endSession();
        }
    }

    async getChallenges(input: GetChallengesInput) {
        const {
            page,
            limit,
            status,
            market,
            fixtureId,
        } = input;

        if (
            !Number.isSafeInteger(page) ||
            page < 1 ||
            !Number.isSafeInteger(limit) ||
            limit < 1 ||
            limit > 50
        ) {
            throw new ApiError(400, "Invalid pagination parameters");
        }

        const filter: Record<string, unknown> = {
            status: status ?? "OPEN",
        };

        if (market) {
            filter.market = market;
        }

        if (fixtureId) {
            filter.fixtureId = fixtureId;
        }

        const skip = (page - 1) * limit;

        const [challenges, total] = await Promise.all([
            ChallengeModel.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),

            ChallengeModel.countDocuments(filter),
        ]);

        return {
            challenges,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async getChallengeById(challengeId: string) {
        if (!mongoose.Types.ObjectId.isValid(challengeId)) {
            throw new ApiError(400, "Invalid challenge ID");
        }

        const challenge = await ChallengeModel.findById(challengeId).lean();

        if (!challenge) {
            throw new ApiError(404, "Challenge not found");
        }

        return challenge;
    }


    async getMyStakes(
        userId: string,
        page: number,
        limit: number,
        side?: "BACK" | "OPPOSE"
    ) {
        if (
            !Number.isSafeInteger(page) ||
            page < 1 ||
            !Number.isSafeInteger(limit) ||
            limit < 1 ||
            limit > 50
        ) {
            throw new ApiError(400, "Invalid pagination parameters");
        }

        const skip = (page - 1) * limit;

        const [participants, total] = await Promise.all([
            ChallengeParticipantModel.find({  userId,
  ...(side ? { side } : {}), })
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),

            ChallengeParticipantModel.countDocuments({  userId,
  ...(side ? { side } : {}), }),
        ]);

        const challengeIds = participants.map(
            (participant) => participant.challengeId
        );

        const challenges = await ChallengeModel.find({
            _id: { $in: challengeIds },
        }).lean();

        const challengeMap = new Map(
            challenges.map((challenge) => [
                String(challenge._id),
                challenge,
            ])
        );

        const stakes = participants.map((participant) => ({
            ...participant,
            challenge:
                challengeMap.get(String(participant.challengeId)) ?? null,
        }));

        return {
            stakes,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

}

export const challengeService = new ChallengeService();