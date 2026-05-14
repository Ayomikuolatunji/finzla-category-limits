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

export interface CreateLimitPayload {
  category: string;
  amount: number;
  currency?: string;
}

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...init?.headers
    },
    ...init
  });

  const payload = (await response.json()) as T & { error?: { message?: string } };

  if (!response.ok) {
    throw new Error(payload.error?.message ?? "Request failed");
  }

  return payload;
}

export async function getLimitSummaries(): Promise<LimitSummary[]> {
  const response = await request<{ data: LimitSummary[] }>("/limit-summary");
  return response.data;
}

export async function getActivities(): Promise<ActivityRecord[]> {
  const response = await request<{ data: ActivityRecord[] }>("/activities");
  return response.data;
}

export async function createLimit(payload: CreateLimitPayload): Promise<CategoryLimit> {
  const response = await request<{ data: CategoryLimit }>("/limits", {
    method: "POST",
    body: JSON.stringify(payload)
  });

  return response.data;
}
