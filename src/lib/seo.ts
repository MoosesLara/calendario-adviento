import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

/** URL absoluta de una ruta, respetando la subruta de publicación. */
export function absoluteUrl(path = "/"): string {
  const clean = path.replace(/^\/|\/$/g, "");
  return clean ? `${siteConfig.url}/${clean}/` : `${siteConfig.url}/`;
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "es_ES",
      type: "website",
    },
  };
}
