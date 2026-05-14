import { Router } from "express";
import { z } from "zod";
import type { LimitRepository } from "../repositories/limitRepository.js";

const createLimitSchema = z.object({
  category: z.string().trim().min(1, "category is required").max(80),
  amount: z.coerce.number().positive("amount must be greater than zero"),
  currency: z.string().trim().length(3).optional()
});

export function createLimitsRouter(limitRepository: LimitRepository): Router {
  const router = Router();

  router.get("/", (_request, response) => {
    response.json({ data: limitRepository.findAll() });
  });

  router.post("/", (request, response) => {
    const result = createLimitSchema.safeParse(request.body);

    if (!result.success) {
      return response.status(400).json({
        error: {
          message: "Invalid limit payload",
          details: result.error.flatten().fieldErrors
        }
      });
    }

    const limit = limitRepository.create(result.data);
    return response.status(201).json({ data: limit });
  });

  return router;
}
