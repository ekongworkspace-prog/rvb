
import { goalApiService } from "./football/goal-api.service.js";

class FixtureService {
  async getLiveFixtures() {
    const fixtures =
      await goalApiService.getLiveFixtures();

    return fixtures ?? [];
  }

  async getFixturesByDate(date: string) {
    const fixtures =
      await goalApiService.getFixturesByDate(date);

    return fixtures ?? [];
  }

  async getFixtureById(id: string) {
    return goalApiService.getFixtureById(id);
  }

  async getFixtureEvents(id: string) {
    const events =
      await goalApiService.getFixtureEvents(id);

    return events ?? [];
  }
}

export const fixtureService = new FixtureService();
