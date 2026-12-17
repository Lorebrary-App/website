import type { Metadata } from "next";
import { site } from "@/content/site";

type Input = {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
};

/** Per-page metadata (docs/06). URLs are relative to metadataBase set in app/layout.tsx. */
export function buildMetadata({
  title,
  description,
  path,
  noindex,
}: Input): Metadata {
  return {
    title,
    description,
    ...(path && { alternates: { canonical: path } }),
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en",
    },
    twitter: { card: "summary_large_image", title, description },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
