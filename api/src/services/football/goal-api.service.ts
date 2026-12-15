
import { FixtureResponse } from "../../types/fixture.js";
import { goalApiClient } from "./goal-api.client.js";

class GoalApiService {
  async getLiveFixtures() {
    return goalApiClient.get<FixtureResponse[]>(
      "/fixtures/live"
    );
  }

  async getTodaysResults() {
  return goalApiClient.get<FixtureResponse[]>(
    "/results/today"
  );
}

async getYesterdaysResults() {
  return goalApiClient.get<FixtureResponse[]>(
    "/results/yesterday"
  );
}

async getResultsByDate(date: string) {
  return goalApiClient.get<FixtureResponse[]>(
    `/results/date/${date}`
  );
}

  async getFixturesByDate(date: string) {
    return goalApiClient.get<FixtureResponse[]>(
      `/fixtures/date/${date}`
    );
  }

  async getFixtureById(id: string) {
    return goalApiClient.get<FixtureResponse>(
      `/fixtures/${encodeURIComponent(id)}`
    );
  }

  async getFixtureEvents(id: string) {
    return goalApiClient.get<FixtureResponse[]>(
      `/fixtures/${encodeURIComponent(id)}/events`
    );
  }
}

export const goalApiService = new GoalApiService();
