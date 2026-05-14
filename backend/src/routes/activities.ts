import { Router } from "express";
import type { ActivityRepository } from "../repositories/activityRepository.js";

export function createActivitiesRouter(activityRepository: ActivityRepository): Router {
  const router = Router();

  router.get("/", (_request, response) => {
    response.json({ data: activityRepository.findAll() });
  });

  return router;
}
