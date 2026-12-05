import { env } from "@/config/env";

export const siteConfig = {
  name: "Calendario de adviento",
  description: "25 cupones sorpresa para canjear de uno en uno, uno cada 24 horas.",
  url: env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, ""),
  locale: "es",
} as const;
