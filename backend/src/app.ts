import cors from "cors";
import express from "express";
import { defaultActivities, defaultLimits } from "./data/defaultData.js";
import { ActivityRepository } from "./repositories/activityRepository.js";
import { LimitRepository } from "./repositories/limitRepository.js";
import { createActivitiesRouter } from "./routes/activities.js";
import { createLimitsRouter } from "./routes/limits.js";
import { createSummaryRouter } from "./routes/summary.js";

export interface AppDependencies {
  limitRepository: LimitRepository;
  activityRepository: ActivityRepository;
}

export function createDefaultDependencies(): AppDependencies {
  return {
    limitRepository: new LimitRepository(defaultLimits),
    activityRepository: new ActivityRepository(defaultActivities)
  };
}

export function createApp(dependencies: AppDependencies = createDefaultDependencies()) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.use("/limits", createLimitsRouter(dependencies.limitRepository));
  app.use("/activities", createActivitiesRouter(dependencies.activityRepository));
  app.use(
    "/limit-summary",
    createSummaryRouter(dependencies.limitRepository, dependencies.activityRepository)
  );

  app.use((_request, response) => {
    response.status(404).json({ error: { message: "Route not found" } });
  });

  return app;
}
