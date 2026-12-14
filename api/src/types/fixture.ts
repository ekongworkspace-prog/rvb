export interface FixtureResponse {
    id: string;
    apiId: string;

    homeTeamId: string;
    homeTeamName: string;
    teamHomeBadge?: string;

    awayTeamId: string;
    awayTeamName: string;
    teamAwayBadge?: string;

    leagueName?: string;
    leagueLogo?: string;

    kickoffUtc: string;
    matchStatus: string;
    matchPeriod: string | null;

    homeTeamScore: string | null;
    awayTeamScore: string | null;
    matchMinute: string | null;
}