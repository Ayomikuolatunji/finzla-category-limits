import type { ActivityRecord, CategoryLimit, LimitSummary, UsageStatus } from "./models.js";

const normalizeCategory = (category: string) => category.trim().toLowerCase();

const roundMoney = (value: number) => Math.round(value * 100) / 100;

export function getUsageStatus(percentageUsed: number): UsageStatus {
  if (percentageUsed > 100) {
    return "Exceeded";
  }

  if (percentageUsed >= 80) {
    return "Warning";
  }

  return "On Track";
}

export function calculateLimitSummaries(
  limits: CategoryLimit[],
  activities: ActivityRecord[]
): LimitSummary[] {
  const usageByCategory = activities.reduce<Map<string, number>>((totals, activity) => {
    const key = normalizeCategory(activity.category);
    totals.set(key, (totals.get(key) ?? 0) + activity.amount);
    return totals;
  }, new Map());

  return limits.map((limit) => {
    const usage = roundMoney(usageByCategory.get(normalizeCategory(limit.category)) ?? 0);
    const percentageUsed = limit.amount > 0 ? roundMoney((usage / limit.amount) * 100) : 0;

    return {
      limit,
      usage,
      percentageUsed,
      remaining: roundMoney(limit.amount - usage),
      status: getUsageStatus(percentageUsed)
    };
  });
}
