import type { ActivityRecord, CategoryLimit } from "../domain/models.js";

export const defaultLimits: CategoryLimit[] = [
  {
    id: "limit-food",
    category: "Food",
    amount: 500,
    currency: "NGN",
    createdAt: "2026-05-01T08:00:00.000Z"
  },
  {
    id: "limit-transport",
    category: "Transport",
    amount: 200,
    currency: "NGN",
    createdAt: "2026-05-01T08:00:00.000Z"
  },
  {
    id: "limit-learning",
    category: "Learning",
    amount: 300,
    currency: "NGN",
    createdAt: "2026-05-01T08:00:00.000Z"
  }
];

export const defaultActivities: ActivityRecord[] = [
  {
    id: "activity-1",
    category: "Food",
    description: "Lunch at cafeteria",
    amount: 120,
    occurredAt: "2026-05-06T12:30:00.000Z"
  },
  {
    id: "activity-2",
    category: "Food",
    description: "Groceries",
    amount: 80,
    occurredAt: "2026-05-08T17:20:00.000Z"
  },
  {
    id: "activity-3",
    category: "Transport",
    description: "Ride to office",
    amount: 100,
    occurredAt: "2026-05-05T07:45:00.000Z"
  },
  {
    id: "activity-4",
    category: "Transport",
    description: "Weekend bus fare",
    amount: 80,
    occurredAt: "2026-05-11T09:10:00.000Z"
  },
  {
    id: "activity-5",
    category: "Learning",
    description: "Course subscription",
    amount: 180,
    occurredAt: "2026-05-02T10:00:00.000Z"
  },
  {
    id: "activity-6",
    category: "Learning",
    description: "Technical book",
    amount: 150,
    occurredAt: "2026-05-12T14:00:00.000Z"
  },
  {
    id: "activity-7",
    category: "Entertainment",
    description: "Cinema ticket",
    amount: 60,
    occurredAt: "2026-05-10T18:45:00.000Z"
  }
];
