import { business } from "../config/business";

/**
 * Generate Schema.org RealEstateAgent JSON-LD structured data
 */
export function getRealEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: business.name,
    legalName: business.legalName,
    description: business.defaultDescription,
    url: business.siteUrl,
    logo: `${business.siteUrl}/images/logo.png`,
    image: business.defaultImage,
    telephone: business.phone,
    email: business.email,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country
    },
    areaServed: business.serviceAreas.map(area => ({
      "@type": "AdministrativeArea",
      name: `${area}, Kanyakumari District`
    }))
  };
}

/**
 * Generate Schema.org ContactPage JSON-LD
 */
export function getContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${business.name}`,
    description: `Get in touch with ${business.name} for property buying, selling, renting, and verified advisory in Kanyakumari.`,
    url: `${business.siteUrl}/contact`,
    mainEntity: {
      "@type": "RealEstateAgent",
      name: business.name,
      telephone: business.phone,
      email: business.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: business.address.street,
        addressLocality: business.address.city,
        addressRegion: business.address.state,
        postalCode: business.address.postalCode,
        addressCountry: business.address.country
      }
    }
  };
}

/**
 * Generate Schema.org AboutPage JSON-LD
 */
export function getAboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${business.name}`,
    description: business.defaultDescription,
    url: `${business.siteUrl}/about`,
    mainEntity: getRealEstateAgentSchema()
  };
}

/**
 * Generate Schema.org SingleFamilyResidence / RealEstateListing JSON-LD
 * @param {Object} property
 */
export function getPropertySchema(property) {
  if (!property) return null;

  return {
    "@context": "https://schema.org",
    "@type": property.propertyType === "apartment" 
      ? "Apartment" 
      : property.propertyType === "plot" || property.propertyType === "land" 
      ? "Place" 
      : "SingleFamilyResidence",
    name: property.title,
    description: property.description,
    image: property.images && property.images.length > 0 ? property.images : [business.defaultImage],
    url: `${business.siteUrl}/properties/${property.slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: property.location,
      addressRegion: property.district || "Kanyakumari",
      addressCountry: "India"
    },
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.area,
      unitCode: "FTK"
    },
    ...(property.bedrooms ? { numberOfBedrooms: property.bedrooms } : {}),
    ...(property.bathrooms ? { numberOfBathroomsTotal: property.bathrooms } : {}),
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: business.currency,
      availability: property.status === "available" ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
      url: `${business.siteUrl}/properties/${property.slug}`,
      validFrom: "2025-01-01"
    }
  };
}

/**
 * Generate BreadcrumbList JSON-LD
 * @param {Array<{name: string, url: string}>} items
 */
export function getBreadcrumbSchema(items) {
  if (!items || !items.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${business.siteUrl}${item.url}`
    }))
  };
}

/**
 * Generate FAQPage JSON-LD
 * @param {Array<{question: string, answer: string}>} faqs
 */
export function getFAQSchema(faqs) {
  if (!faqs || !faqs.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}
