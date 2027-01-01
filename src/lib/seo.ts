import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

const ogImage = {
  url: "/og-arriveus.jpg",
  width: 1200,
  height: 630,
  alt: "ArriveUS — 한국인을 위한 미국 정착 가이드",
} as const;

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  index?: boolean;
  /** Use on the homepage so the layout title template is not appended. */
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  index = true,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const canonicalPath = path === "/" ? "/" : path;
  const url = path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}
