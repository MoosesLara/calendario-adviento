import type { Metadata } from "next";

import { JsonLd } from "@/components/layout/json-ld";
import { siteConfig } from "@/config/site";
import { AdventHome } from "@/features/advent/components/advent-home";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: siteConfig.name,
    description: siteConfig.description,
    path: "/",
  });
}

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.name,
          description: siteConfig.description,
          url: absoluteUrl(),
        }}
      />
      <AdventHome title={siteConfig.name} />
    </>
  );
}
