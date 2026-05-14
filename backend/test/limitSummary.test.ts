import { describe, expect, it } from "vitest";
import { calculateLimitSummaries, getUsageStatus } from "../src/domain/limitSummary.js";
import type { ActivityRecord, CategoryLimit } from "../src/domain/models.js";

describe("limit summary calculation", () => {
  it("maps usage percentages to the required statuses", () => {
    expect(getUsageStatus(79.99)).toBe("On Track");
    expect(getUsageStatus(80)).toBe("Warning");
    expect(getUsageStatus(100)).toBe("Warning");
    expect(getUsageStatus(100.01)).toBe("Exceeded");
  });

  it("aggregates activities by category and compares them with each limit", () => {
    const limits: CategoryLimit[] = [
      {
        id: "limit-food",
        category: "Food",
        amount: 200,
        currency: "NGN",
        createdAt: "2026-05-01T00:00:00.000Z"
      },
      {
        id: "limit-transport",
        category: "Transport",
        amount: 100,
        currency: "NGN",
        createdAt: "2026-05-01T00:00:00.000Z"
      }
    ];

    const activities: ActivityRecord[] = [
      {
        id: "activity-1",
        category: "food",
        description: "Lunch",
        amount: 80,
        occurredAt: "2026-05-02T00:00:00.000Z"
      },
      {
        id: "activity-2",
        category: "Food",
        description: "Groceries",
        amount: 90,
        occurredAt: "2026-05-03T00:00:00.000Z"
      },
      {
        id: "activity-3",
        category: "Transport",
        description: "Ride",
        amount: 120,
        occurredAt: "2026-05-04T00:00:00.000Z"
      }
    ];

    const summaries = calculateLimitSummaries(limits, activities);

    expect(summaries[0]).toMatchObject({
      usage: 170,
      percentageUsed: 85,
      remaining: 30,
      status: "Warning"
    });
    expect(summaries[1]).toMatchObject({
      usage: 120,
      percentageUsed: 120,
      remaining: -20,
      status: "Exceeded"
    });
  });
});
