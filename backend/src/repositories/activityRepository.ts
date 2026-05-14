import type { ActivityRecord } from "../domain/models.js";

export class ActivityRepository {
  private activities: ActivityRecord[];

  constructor(seedActivities: ActivityRecord[] = []) {
    this.activities = seedActivities.map((activity) => ({ ...activity }));
  }

  findAll(): ActivityRecord[] {
    return this.activities.map((activity) => ({ ...activity }));
  }
}
