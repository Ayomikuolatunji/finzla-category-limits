import { Router } from "express";
import { calculateLimitSummaries } from "../domain/limitSummary.js";
import type { ActivityRepository } from "../repositories/activityRepository.js";
import type { LimitRepository } from "../repositories/limitRepository.js";

export function createSummaryRouter(
  limitRepository: LimitRepository,
  activityRepository: ActivityRepository
): Router {
  const router = Router();

  router.get("/", (_request, response) => {
    const summaries = calculateLimitSummaries(
      limitRepository.findAll(),
      activityRepository.findAll()
    );

    response.json({ data: summaries });
  });

  return router;
}
