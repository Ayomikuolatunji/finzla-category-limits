import { randomUUID } from "node:crypto";
import type { CategoryLimit, CreateLimitInput } from "../domain/models.js";

export class LimitRepository {
  private limits: CategoryLimit[];

  constructor(seedLimits: CategoryLimit[] = []) {
    this.limits = seedLimits.map((limit) => ({ ...limit }));
  }

  findAll(): CategoryLimit[] {
    return this.limits.map((limit) => ({ ...limit }));
  }

  create(input: CreateLimitInput): CategoryLimit {
    const limit: CategoryLimit = {
      id: randomUUID(),
      category: input.category.trim(),
      amount: input.amount,
      currency: input.currency?.trim().toUpperCase() || "NGN",
      createdAt: new Date().toISOString()
    };

    this.limits.push(limit);
    return { ...limit };
  }
}
