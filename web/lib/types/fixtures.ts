export interface FixtureTeam {
  id: string;
  name: string;
  badge: string | null;
}

export interface FixtureLeague {
  id: string;
  name: string;
  logo: string | null;
}

export interface FixtureEvent {
  id: string;
  fixtureId: string;
  time: string | null;
  type: string;
  homeScorer: string | null;
  homeScorerId: string | null;
  homeAssist: string | null;
  homeAssistId: string | null;
  awayScorer: string | null;
  awayScorerId: string | null;
  awayAssist: string | null;
  awayAssistId: string | null;
  score: string | null;
  info: string | null;
  scoreInfoTime: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Fixture {
  id: string;
  apiId: string;

  countryId: string;
  countryName: string;

  leagueId: string;
  leagueName: string;
  leagueYear: string;

  matchDate: string;
  matchTime: string;
  kickoffUtc: string;

  matchStatus: string;
  matchLive: string;
  matchMinute: string | null;
  matchElapsed: number | null;
  matchExtra: string | null;
  matchPeriod: string | null;
  clockUpdatedAt: string | null;

  homeTeamId: string;
  homeTeamName: string;
  homeTeamScore: string | null;
  homeTeamHalftimeScore: string | null;
  homeTeamExtraScore: string | null;
  homeTeamPenaltyScore: string | null;
  homeTeamFtScore: string | null;
  homeTeamSystem: string | null;

  awayTeamId: string;
  awayTeamName: string;
  awayTeamScore: string | null;
  awayTeamHalftimeScore: string | null;
  awayTeamExtraScore: string | null;
  awayTeamPenaltyScore: string | null;
  awayTeamFtScore: string | null;
  awayTeamSystem: string | null;

  matchRound: string | null;
  matchStadium: string | null;
  matchReferee: string | null;

  teamHomeBadge: string | null;
  teamAwayBadge: string | null;
  leagueLogo: string | null;
  countryLogo: string | null;

  fkStageKey: string | null;
  stageName: string | null;

  videosCheckedAt: string | null;
  createdAt: string;
  updatedAt: string;

  league: FixtureLeague;
  homeTeam: FixtureTeam;
  awayTeam: FixtureTeam;

  events: FixtureEvent[];
}

export interface FixturesResponse {
  success: boolean;
  message: string;
  data: Fixture[];
}

export interface FixtureResponse {
  success: boolean;
  message: string;
  data: Fixture;
}