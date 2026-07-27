import { Metadata } from "next";
import { profile, seoContent, structuredData } from "@/data/profile";

export function constructMetadata(): Metadata {
  return {
    title: seoContent.title,
    description: seoContent.description,
    keywords: seoContent.keywords,
    metadataBase: new URL("https://example.com"),
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: seoContent.title,
      description: seoContent.description,
      url: "/",
      type: "website",
      siteName: profile.fullName,
      images: [{ url: profile.profileImage, width: 1200, height: 630, alt: profile.fullName }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoContent.title,
      description: seoContent.description,
      images: [profile.profileImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildJsonLd() {
  return JSON.stringify(structuredData);
}
