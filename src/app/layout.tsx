import type { Metadata } from "next";
import { Lato, Mountains_of_Christmas } from "next/font/google";

import { siteConfig } from "@/config/site";

import "./globals.css";

const sans = Lato({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});
const display = Mountains_of_Christmas({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "700",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.locale}
      className={`${sans.variable} ${display.variable} h-full bg-[#06291f] antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
