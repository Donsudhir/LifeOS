import { z } from "zod";

export const captureKinds = ["note", "task", "idea", "link"] as const;

export const sensitivityLevels = [
  "normal",
  "sensitive",
  "highly_sensitive",
] as const;

export const captureInputSchema = z.object({
  rawContent: z.string().trim().min(1).max(20_000),
  captureKind: z.enum(captureKinds).optional(),
  capturedAt: z.coerce.date().optional(),
  sensitivity: z.enum(sensitivityLevels).default("normal"),
  sourceUrl: z.url().max(2_048).optional(),
});

export type CaptureInput = z.infer<typeof captureInputSchema>;