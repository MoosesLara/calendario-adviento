import { z } from "zod";

const envSchema = z.object({
  /** URL pública completa del sitio, incluida la subruta si la hay. */
  NEXT_PUBLIC_SITE_URL: z.url({ protocol: /^https?$/ }).default("http://localhost:3000"),
  /** Subruta de publicación: vacía o con la forma "/regalos". */
  NEXT_PUBLIC_BASE_PATH: z
    .string()
    .regex(/^(\/[\w.-]+)*$/, 'Debe estar vacía o empezar por "/" y no terminar en "/"')
    .default(""),
});

// Cada variable se nombra de forma explícita para que Next.js la incluya en el cliente.
export const env = envSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
});
