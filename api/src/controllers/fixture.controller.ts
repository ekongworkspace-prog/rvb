
import type { Request, Response } from "express";

import { z } from "zod";

import { fixtureService } from "../services/fixture.service.js";
import { ApiError } from "../utils/api-error.js";

class FixtureController {
  async getLiveFixtures(
    req: Request,
    res: Response
  ) {
    const fixtures =
      await fixtureService.getLiveFixtures();

    res.status(200).json({
      success: true,
      message: "Live fixtures retrieved successfully",
      data: fixtures,
    });
  }

  async getFixtureById(
    req: Request,
    res: Response
  ) {
    const { id } = req.params;

    if (typeof id !== "string" || !id) {
      throw new ApiError(
        400,
        "Fixture ID is required"
      );
    }

    const fixture =
      await fixtureService.getFixtureById(id);

    if (!fixture) {
      throw new ApiError(
        404,
        "Fixture not found"
      );
    }

    res.status(200).json({
      success: true,
      message: "Fixture retrieved successfully",
      data: fixture,
    });
  }

  async getFixtureEvents(
    req: Request,
    res: Response
  ) {
    const { id } = req.params;

    if (typeof id !== "string" || !id) {
      throw new ApiError(
        400,
        "Fixture ID is required"
      );
    }

    const events =
      await fixtureService.getFixtureEvents(id);

    res.status(200).json({
      success: true,
      message: "Fixture events retrieved successfully",
      data: events ?? [],
    });
  }

  async getResultsByDate(
  req: Request,
  res: Response
) {
  const dateSchema = z.iso.date();

  const result = dateSchema.safeParse(
    req.params.date
  );

  if (!result.success) {
    throw new ApiError(
      400,
      "Invalid date. Expected YYYY-MM-DD"
    );
  }

  const results =
    await fixtureService.getResultsByDate(
      result.data
    );

  res.status(200).json({
    success: true,
    message: "Match results retrieved successfully",
    data: results,
  });
}

  async getTodaysResults(
    req: Request,
    res: Response
  ) {
    const results =
      await fixtureService.getTodaysResults();
    res.status(200).json({
      success: true,
      message: "Today's results retrieved successfully",
      data: results,
    });
  }

  async getYesterdaysResults(
    req: Request,
    res: Response
  ) {
    const results =
      await fixtureService.getYesterdaysResults();
    res.status(200).json({
      success: true,
      message: "Yesterday's results retrieved successfully",
      data: results,
    });
  }

    async getFixturesByDate(
    req: Request,
    res: Response
  ) {
    const dateSchema = z.iso.date();

    const result = dateSchema.safeParse(
      req.params.date
    );

    if (!result.success) {
      throw new ApiError(
        400,
        "Invalid date. Expected YYYY-MM-DD"
      );
    }

    const fixtures =
      await fixtureService.getFixturesByDate(
        result.data
      );

    res.status(200).json({
      success: true,
      message: "Fixtures retrieved successfully",
      data: fixtures,
    });
  }
}

export const fixtureController =
  new FixtureController();
