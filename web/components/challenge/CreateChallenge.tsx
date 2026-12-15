"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Info,
    Swords,
    Target,
    Trophy,
    Wallet,
} from "lucide-react";

import { useFixture } from "@/lib/queries/fixtures";
import { useCreateChallenge } from "@/lib/hooks/use-challenges";
import type { ChallengeSelection } from "@/lib/types/challenges";


type MarketId = "full-time" | "half-time" | "total-goals" | "both-score";

interface MarketOption {
    id: string;
    label: string;
    badge?: string | null;
    opposite: string;
}

const TeamBadge = ({ badge }: { badge: string | null; }) => {
    if (!badge) {
        return (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800">
                {badge && (
                    <img
                        src={badge}
                        alt=""
                        className="w-5 h-5 object-contain"
                    />
                )}
            </div>
        );
    }
}

const MARKETS: {
    id: MarketId;
    label: string;
    description: string;
}[] = [
        {
            id: "full-time",
            label: "Full-time result",
            description: "What will happen by the end of the match?",
        },
        {
            id: "half-time",
            label: "Half-time result",
            description: "What will the score be at half-time?",
        },
        {
            id: "total-goals",
            label: "Total goals",
            description: "Predict the total number of goals.",
        },
        {
            id: "both-score",
            label: "Both teams to score",
            description: "Will both teams find the net?",
        },
    ];

function getMarketOptions(
    market: MarketId,
    homeTeam: {
        title: string;
        badge: string | null;
    },
    awayTeam: {
        title: string;
        badge: string | null;
    }
): MarketOption[] {
    switch (market) {
        case "full-time":
            return [
                {
                    id: "home",
                    label: `${homeTeam.title} to win `,
                    badge: homeTeam.badge,
                    opposite: `${homeTeam.title} not to win`,
                },
                {
                    id: "draw",
                    label: "The match ends in a draw",
                    opposite: "The match does not end in a draw",
                },
                {
                    id: "away",
                    label: `${awayTeam.title} to win `,
                    badge: awayTeam.badge,
                    opposite: `${awayTeam.title} not to win`,
                },
            ];

        case "half-time":
            return [
                {
                    id: "home",
                    label: `${homeTeam.title} leading at half-time`,
                    badge: homeTeam.badge,
                    opposite: `${homeTeam.title} not leading at half-time`,
                },
                {
                    id: "draw",
                    label: "The score is level at half-time",
                    opposite: "The score is not level at half-time",
                },
                {
                    id: "away",
                    label: `${awayTeam.title} leading at half-time`,
                    badge: awayTeam.badge,
                    opposite: `${awayTeam.title} not leading at half-time`,
                },
            ];

        case "total-goals":
            return [
                {
                    id: "over",
                    label: "Over 2.5 goals",
                    opposite: "Under 2.5 goals",
                },
                {
                    id: "under",
                    label: "Under 2.5 goals",
                    opposite: "Over 2.5 goals",
                },
            ];

        case "both-score":
            return [
                {
                    id: "yes",
                    label: "Both teams to score — Yes",
                    opposite: "Both teams to score — No",
                },
                {
                    id: "no",
                    label: "Both teams to score — No",
                    opposite: "Both teams to score — Yes",
                },
            ];
    }
}

const currency = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
});

function formatKickoff(value: string) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat("en-NG", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(date);
}

export default function CreateChallenge() {
    const searchParams = useSearchParams();
    const fixtureId = searchParams.get("fixtureId") ?? "";

    const {
        data: fixtureResponse,
        isLoading,
        isError,
        error,
        refetch,
    } = useFixture(fixtureId, Boolean(fixtureId));

    const [market, setMarket] = useState<MarketId>("full-time");
    const [selectedOption, setSelectedOption] = useState("");
    const [stake, setStake] = useState("");
    const [showPreview, setShowPreview] = useState(false);

    const createChallenge = useCreateChallenge();

    const submissionKeyRef = useRef<{
        signature: string;
        key: string;
    } | null>(null);

    const fixture = fixtureResponse?.data;


    const options = fixture
        ? getMarketOptions(
            market,
            {
                title: fixture.homeTeamName,
                badge: fixture.teamHomeBadge,
            },
            {
                title: fixture.awayTeamName,
                badge: fixture.teamAwayBadge,
            }
        )
        : [];

    const selectedMarket = MARKETS.find((item) => item.id === market);
    const selectedPrediction = options.find(
        (option) => option.id === selectedOption
    );

    const stakeAmount = Number(stake);
    const validStake = Number.isFinite(stakeAmount) && stakeAmount > 0;

    // The displayed reward assumes the opening stake is fully matched.
    const potentialReward = validStake ? stakeAmount * 2 * 0.95 : 0;
    const platformFee = validStake ? stakeAmount * 2 * 0.05 : 0;

    function handleMarketChange(nextMarket: MarketId) {
        setMarket(nextMarket);
        setSelectedOption("");
        setShowPreview(false);
    }

    function handlePreview(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!selectedPrediction || !validStake) return;

        setShowPreview(true);
    }

    async function handleCreateChallenge() {
        if (!selectedPrediction || !validStake || !fixture) return;

        const stakeInKobo = Math.round(stakeAmount * 100);

        if (!Number.isSafeInteger(stakeInKobo) || stakeInKobo <= 0) {
            return;
        }

        const payload = {
            fixtureId: fixture.id,
            market,
            selection: selectedOption as ChallengeSelection,
            stake: stakeInKobo,
        };

        const signature = JSON.stringify(payload);

        if (submissionKeyRef.current?.signature !== signature) {
            submissionKeyRef.current = {
                signature,
                key: crypto.randomUUID(),
            };
        }

        try {
            await createChallenge.mutateAsync({
                payload,
                idempotencyKey: submissionKeyRef.current.key,
            });

            submissionKeyRef.current = null;
        } catch {
            // The mutation error is displayed in the preview below.
        }
    }

    if (!fixtureId) {
        return (
            <div className="mx-auto max-w-3xl py-20 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900">
                    <Swords className="h-6 w-6 text-emerald-500" />
                </div>

                <h1 className="text-xl font-bold text-white">
                    Choose a match first
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                    Open a match from the Match Centre to create a challenge.
                </p>

                <Link
                    href="/fixtures"
                    className="mt-6 inline-flex items-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-500"
                >
                    Go to Match Centre
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="mx-auto max-w-5xl space-y-5 animate-pulse">
                <div className="h-8 w-56 rounded bg-slate-800" />
                <div className="h-44 rounded-2xl bg-slate-900" />
                <div className="h-72 rounded-2xl bg-slate-900" />
            </div>
        );
    }

    if (isError || !fixture) {
        return (
            <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/60 px-6 py-16 text-center">
                <p className="font-semibold text-white">
                    Unable to load this match
                </p>

                <p className="mt-2 text-sm text-slate-400">
                    {error?.message || "The fixture could not be found."}
                </p>

                <div className="mt-6 flex justify-center gap-3">
                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-500"
                    >
                        Try again
                    </button>

                    <Link
                        href="/fixtures"
                        className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-slate-800"
                    >
                        Back to fixtures
                    </Link>
                </div>
            </div>
        );
    }

    const kickoff = fixture.kickoffUtc || fixture.matchDate;

    return (
        <div className="space-y-5 sm:w-275 w-full mx-auto px-4 sm:px-0 py-10 sm:py-16">
            {/* Page heading */}
            <div>
                <Link
                    href={`/fixtures/${fixture.id}`}
                    className="mb-5 inline-flex items-center text-sm font-medium text-slate-400 transition-colors hover:text-white"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to match
                </Link>

                <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                        <Swords className="h-5 w-5 text-emerald-500" />
                    </div>

                    <div className="min-w-0">
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            Create a challenge
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">
                            Back your prediction. Let another fan take the opposite side.
                        </p>
                    </div>
                </div>
            </div>

            {/* Selected fixture */}
            <div className="flex flex-col gap-2 border-b border-slate-800 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Trophy className="h-3.5 w-3.5 text-emerald-500" />
                    Selected match
                </div>

                <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-400">
                    Fixture selected
                </span>
            </div>

            {/* Challenge form */}
            <form onSubmit={handlePreview} className="space-y-6">
                {/* Market selection */}
                <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
                    <div className="mb-5">
                        <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-emerald-500" />
                            <h2 className="font-bold text-white">Choose your market</h2>
                        </div>

                        <p className="mt-1 text-sm text-slate-400">
                            What do you want to challenge other fans on?
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {MARKETS.map((item) => {
                            const active = market === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleMarketChange(item.id)}
                                    className={`rounded-xl border p-4 text-left transition-colors ${active
                                        ? "border-emerald-500/60 bg-emerald-500/10"
                                        : "border-slate-800 bg-slate-950/40 hover:border-slate-700"
                                        }`}
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <span
                                            className={`text-sm font-semibold ${active ? "text-emerald-400" : "text-slate-200"
                                                }`}
                                        >
                                            {item.label}

                                        </span>

                                        {active && (
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                                        )}
                                    </div>

                                    <p className="mt-1.5 text-xs text-slate-500">
                                        {item.description}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Prediction selection */}
                <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
                    <div className="mb-5">
                        <h2 className="font-bold text-white">Your proposition</h2>
                        <p className="mt-1 text-sm text-slate-400">
                            Select the outcome you believe will happen.
                        </p>
                    </div>

                    <div className="space-y-3">
                        {options.map((option) => {
                            const active = selectedOption === option.id;

                            return (
                                <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => {
                                        setSelectedOption(option.id);
                                        setShowPreview(false);
                                    }}
                                    className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${active
                                        ? "border-emerald-500/60 bg-emerald-500/10"
                                        : "border-slate-800 bg-slate-950/40 hover:border-slate-700"
                                        }`}
                                >
                                    <span
                                        className={`text-sm font-semibold ${active ? "text-emerald-400" : "text-slate-200 flex items-center gap-2"
                                            }`}
                                    >
                                        {option?.badge && (
                                            <img
                                                src={option.badge}
                                                alt=""
                                                className="w-5 h-5 object-contain"
                                            />
                                        )}
                                        {option.label}
                                    </span>

                                    <span
                                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${active
                                            ? "border-emerald-500 bg-emerald-500"
                                            : "border-slate-600"
                                            }`}
                                    >
                                        {active && (
                                            <span className="h-2 w-2 rounded-full bg-slate-950" />
                                        )}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {selectedPrediction && (
                        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                The opposing side
                            </p>
                            <p className="mt-1 text-sm font-semibold text-slate-300">
                                {selectedPrediction.opposite}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                Anyone who joins against your challenge takes this side.
                            </p>
                        </div>
                    )}
                </section>

                {/* Stake */}
                <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
                    <div className="mb-5 flex items-center gap-2">
                        <Wallet className="h-4 w-4 text-emerald-500" />
                        <h2 className="font-bold text-white">Set your opening stake</h2>
                    </div>

                    <label
                        htmlFor="stake"
                        className="mb-2 block text-sm font-medium text-slate-300"
                    >
                        Amount you want to stake
                    </label>

                    <div className="flex items-center rounded-xl border border-slate-700 bg-slate-950 px-4 transition-colors focus-within:border-emerald-500">
                        <span className="mr-3 text-lg font-semibold text-slate-500">
                            ₦
                        </span>

                        <input
                            id="stake"
                            type="number"
                            inputMode="numeric"
                            min="1"
                            step="1"
                            required
                            value={stake}
                            onChange={(event) => {
                                setStake(event.target.value);
                                setShowPreview(false);
                            }}
                            placeholder="Enter amount"
                            className="w-full bg-transparent py-4 text-lg font-bold text-white outline-none placeholder:text-slate-600"
                        />
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                        This is your opening stake. Opposing fans must match the amount
                        for the displayed potential reward to be realised.
                    </p>

                    {/* Reward calculation */}
                    <div className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-sm text-slate-300">
                                Your opening stake
                            </span>
                            <span className="font-semibold tabular-nums text-white">
                                {validStake ? currency.format(stakeAmount) : "₦0"}
                            </span>
                        </div>

                        <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-sm text-slate-400">
                                Total pool when fully matched
                            </span>

                            <span className="font-medium tabular-nums text-slate-200">
                                {validStake ? currency.format(stakeAmount * 2) : "₦0"}
                            </span>
                        </div>

                        <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-sm text-slate-400">
                                Platform and gateway fee (5%)
                            </span>
                            <span className="font-medium tabular-nums text-slate-300">
                                {validStake ? currency.format(platformFee) : "₦0"}
                            </span>
                        </div>

                        <div className="my-4 border-t border-emerald-500/20" />

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm font-semibold text-emerald-400">
                                    Potential reward
                                </p>
                                <p className="mt-0.5 text-[11px] text-slate-500">
                                    If fully matched and your side wins
                                </p>
                            </div>

                            <span className="text-xl font-bold tabular-nums text-emerald-400">
                                {validStake ? currency.format(potentialReward) : "₦0"}
                            </span>
                        </div>
                    </div>

                    <div className="mt-4 flex gap-2 rounded-lg bg-slate-950/60 p-3">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                        <p className="text-xs leading-relaxed text-slate-500">
                            The potential reward is an estimate based on both sides being
                            fully matched. It includes the 5% combined platform and gateway
                            fee.
                        </p>
                    </div>
                </section>

                {/* Preview action */}
                <button
                    type="submit"
                    disabled={!selectedPrediction || !validStake}
                    className="flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-4 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Preview your challenge
                    <ArrowRight className="ml-2 h-4 w-4" />
                </button>
            </form>

            {/* Local preview only */}
            {showPreview && selectedPrediction && (
                <section className="rounded-2xl border border-emerald-500/30 bg-slate-900 p-5 sm:p-6">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        <h2 className="font-bold text-white">Challenge preview</h2>
                    </div>

                    <p className="mt-1 text-sm text-slate-400">
                        Review your challenge details before submitting.
                    </p>

                    <div className="mt-5 space-y-4">
                        <div>
                            <p className="text-xs text-slate-500">Match</p>
                            <p className="mt-1 text-sm font-semibold text-white">
                                {fixture.homeTeamName} vs {fixture.awayTeamName}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Market</p>
                            <p className="mt-1 text-sm font-semibold text-white">
                                {selectedMarket?.label}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Your proposition</p>
                            <p className="mt-1 text-sm font-semibold text-emerald-400">
                                {selectedPrediction.label}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500">Opposing proposition</p>
                            <p className="mt-1 text-sm font-semibold text-slate-200">
                                {selectedPrediction.opposite}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 border-t border-slate-800 pt-4 sm:grid-cols-2">
                            <div>
                                <p className="text-xs text-slate-500">Opening stake</p>
                                <p className="mt-1 font-bold text-white">
                                    {currency.format(stakeAmount)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">Potential reward</p>
                                <p className="mt-1 font-bold text-emerald-400">
                                    {currency.format(potentialReward)}
                                </p>
                            </div>
                        </div>
                    </div>

                    {createChallenge.isSuccess ? (
                        <div className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                            <div className="flex items-center gap-2 text-emerald-400">
                                <CheckCircle2 className="h-5 w-5" />
                                <p className="font-semibold">Challenge created successfully!</p>
                            </div>

                            <p className="mt-2 text-sm text-slate-400">
                                Your opening stake has been reserved.
                            </p>

                            <p className="mt-2 text-xs text-slate-500">
                                Challenge ID: {createChallenge.data.data._id}
                            </p>
                        </div>
                    ) : (
                        <>
                            {createChallenge.isError && (
                                <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-400">
                                    {createChallenge.error.message}
                                </div>
                            )}

                            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs leading-relaxed text-slate-400">
                                Your stake will be reserved from your available wallet
                                balance when you create this challenge.
                            </div>

                            <button
                                type="button"
                                onClick={handleCreateChallenge}
                                disabled={createChallenge.isPending}
                                className="mt-5 flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-4 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {createChallenge.isPending ? (
                                    "Creating challenge..."
                                ) : (
                                    <>
                                        Create challenge
                                        <Swords className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </button>
                        </>
                    )}
                </section>
            )}
        </div>
    );
}