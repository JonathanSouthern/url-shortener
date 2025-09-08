import { z } from "zod";

export const createShortUrlSchema = z.object({
  url: z
    .string()
    .url()
    .refine((val) => val.startsWith("http://") || val.startsWith("https://"), {
      message: "URL must start with http:// or https://",
    }),
  slug: z
    .string()
    .regex(/^[a-zA-Z0-9-_]+$/)
    .optional(),
});

export type CreateShortUrlRequest = z.infer<typeof createShortUrlSchema>;
