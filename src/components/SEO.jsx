import React from "react";
import { Helmet } from "react-helmet-async";
import { business } from "../config/business";

/**
 * SEO Component using react-helmet-async
 * Injects Title, Meta Description, Canonical URL, OpenGraph, Twitter Cards, and JSON-LD structured data.
 */
export default function SEO({
  title,
  description,
  path = "",
  image,
  type = "website",
  noindex = false,
  jsonLd = null,
}) {
  const metaTitle = title 
    ? `${title} | ${business.name}` 
    : business.defaultTitle;
  const metaDescription = description || business.defaultDescription;
  const canonicalUrl = `${business.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
  const metaImage = image || business.defaultImage;

  return (
    <Helmet>
      {/* Basic HTML Meta */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Robots meta */}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
