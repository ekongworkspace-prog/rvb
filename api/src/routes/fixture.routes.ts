
import { Router } from "express";

import { fixtureController } from "../controllers/fixture.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

const router = Router();

// Live fixtures
router.get(
  "/live",
  asyncHandler((req, res) =>
    fixtureController.getLiveFixtures(req, res)
  )
);

// Results today
router.get(
  "/results/today",
  asyncHandler((req, res) =>
    fixtureController.getTodaysResults(req, res)
  )
);
// Results yesterday
router.get(
  "/results/yesterday",
  asyncHandler((req, res) =>
    fixtureController.getYesterdaysResults(req, res)
  )
);

// Results by date
router.get(
  "/results/date/:date",
  asyncHandler((req, res) =>
    fixtureController.getResultsByDate(req, res)
  )
);

// Fixtures by date
router.get(
  "/date/:date",
  asyncHandler((req, res) =>
    fixtureController.getFixturesByDate(req, res)
  )
);

// Fixture details
router.get(
  "/:id",
  asyncHandler((req, res) =>
    fixtureController.getFixtureById(req, res)
  )
);

// Fixture events
router.get(
  "/:id/events",
  asyncHandler((req, res) =>
    fixtureController.getFixtureEvents(req, res)
  )
);

export default router;
