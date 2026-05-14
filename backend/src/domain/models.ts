export type UsageStatus = "On Track" | "Warning" | "Exceeded";

export interface CategoryLimit {
  id: string;
  category: string;
  amount: number;
  currency: string;
  createdAt: string;
}

export interface ActivityRecord {
  id: string;
  category: string;
  description: string;
  amount: number;
  occurredAt: string;
}

export interface LimitSummary {
  limit: CategoryLimit;
  usage: number;
  percentageUsed: number;
  remaining: number;
  status: UsageStatus;
}

export interface CreateLimitInput {
  category: string;
  amount: number;
  currency?: string;
}
