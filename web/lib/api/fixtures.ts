import { apiClient } from "./client";
import type {
  FixturesResponse,
  FixtureResponse,
  FixtureEvent,
} from "@/lib/types/fixtures";

export const fixturesApi = {
  getLiveFixtures: () => {
    return apiClient<FixturesResponse>(
      "/api/v1/fixtures/live"
    );
  },

  getFixturesByDate: (date: string) => {
    return apiClient<FixturesResponse>(
      `/api/v1/fixtures/date/${date}`
    );
  },

  getTodaysResults: () => {
    return apiClient<FixturesResponse>(
      "/api/v1/fixtures/results/today"
    );
  },

  getYesterdaysResults: () => {
    return apiClient<FixturesResponse>(
      "/api/v1/fixtures/results/yesterday"
    );
  },

  getResultsByDate: (date: string) => {
    return apiClient<FixturesResponse>(
      `/api/v1/fixtures/results/date/${date}`
    );
  },

  getFixtureById: (id: string) => {
    return apiClient<FixtureResponse>(
      `/api/v1/fixtures/${id}`
    );
  },

  getFixtureEvents: (id: string) => {
    return apiClient<{
      success: boolean;
      message: string;
      data: FixtureEvent[];
    }>(`/api/v1/fixtures/${id}/events`);
  },
};