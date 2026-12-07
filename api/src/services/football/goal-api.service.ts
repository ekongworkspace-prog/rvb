
import { goalApiClient } from "./goal-api.client.js";

class GoalApiService {
  async getLiveFixtures() {
    return goalApiClient.get<unknown[]>(
      "/fixtures/live"
    );
  }

  async getFixturesByDate(date: string) {
    return goalApiClient.get<unknown[]>(
      `/fixtures/date/${date}`
    );
  }

  async getFixtureById(id: string) {
    return goalApiClient.get<unknown>(
      `/fixtures/${encodeURIComponent(id)}`
    );
  }

  async getFixtureEvents(id: string) {
    return goalApiClient.get<unknown[]>(
      `/fixtures/${encodeURIComponent(id)}/events`
    );
  }
}

export const goalApiService = new GoalApiService();
