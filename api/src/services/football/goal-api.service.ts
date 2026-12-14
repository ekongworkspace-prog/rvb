
import { FixtureResponse } from "../../types/fixture.js";
import { goalApiClient } from "./goal-api.client.js";

class GoalApiService {
  async getLiveFixtures() {
    return goalApiClient.get<FixtureResponse[]>(
      "/fixtures/live"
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
