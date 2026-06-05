import { z } from "zod";

export const JOB_LIMITS = {
  title: 120,
  description: 5000,
  categoryId: 100,
  skill: 80,
  skills: 25
};

export const createJobSchema = z.object({
  title: z.string().min(4).max(JOB_LIMITS.title),
  description: z.string().min(10).max(JOB_LIMITS.description),
  budgetMin: z.number().nonnegative(),
  budgetMax: z.number().nonnegative(),
  categoryId: z.string().min(1).max(JOB_LIMITS.categoryId),
  skills: z.array(z.string().min(1).max(JOB_LIMITS.skill)).max(JOB_LIMITS.skills).default([])
});

export const updateJobSchema = createJobSchema.partial();
