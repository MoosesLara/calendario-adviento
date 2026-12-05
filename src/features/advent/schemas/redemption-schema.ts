import { z } from "zod";

import { TOTAL_DAYS } from "@/features/advent/utils/unlock";

/** Momentos de canje en milisegundos, en orden de día. */
export const redemptionsSchema = z.array(z.number().int().positive()).max(TOTAL_DAYS);
