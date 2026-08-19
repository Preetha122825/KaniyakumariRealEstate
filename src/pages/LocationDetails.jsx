import React from "react";
import { useParams, Link } from "react-router-dom";
import { 
  MapPin, 
  Building2, 
  Home, 
  Layers, 
  CheckCircle, 
  ArrowRight, 
  Compass,
  Building
} from "lucide-react";

import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import PropertyCard from "../components/PropertyCard";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";

import { locations } from "../data/locations";
import { properties } from "../data/properties";

export default function LocationDetails() {
  const { slug } = useParams();
  const location = locations.find((l) => l.slug === slug);

  if (!location) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <SEO title="Location Not Found" noindex={true} />
        <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm space-y-4">
          <MapPin className="w-16 h-16 text-amber-500 mx-auto" />
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
            Location Not Found
          </h1>
          <p className="text-slate-600 text-sm max-w-md mx-auto">
            The requested town or area is not listed. Please choose from our available locations.
          </p>
          <div className="pt-4">
            <Link
              to="/locations"
              className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800"
            >
              View All Locations
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Filter properties in this location
  const locationProperties = properties.filter(
    (p) => p.locationSlug === location.slug || p.location.toLowerCase() === location.name.toLowerCase()
  );

  const saleProperties = locationProperties.filter((p) => p.purpose === "sale");
  const rentProperties = locationProperties.filter((p) => p.purpose === "rent");

  const locationFaqs = [
    {
      id: `faq-${location.slug}-1`,
      question: `What are the average property rates in ${location.name}?`,
      answer: `Residential property and plot prices in ${location.name} vary based on road access and proximity to main junctions. Residential land typically ranges from ₹3 Lakhs to ₹12 Lakhs per cent depending on the exact locality.`
    },
    {
      id: `faq-${location.slug}-2`,
      question: `Are DTCP approved plots available in ${location.name}?`,
      answer: `Yes, we have verified DTCP approved and panchayat layout plots in ${location.name} with ready bank loan documentation from leading nationalized and private banks.`
    },
    {
      id: `faq-${location.slug}-3`,
      question: `How can I schedule a site inspection in ${location.name}?`,
      answer: `You can click 'View Details' on any listing in ${location.name} and use the direct Call or WhatsApp button to coordinate a guided walkthrough with our local advisor.`
    }
  ];

  return (
    <>
      <SEO
        title={`Properties in ${location.name}, Kanyakumari | Buy & Rent`}
        description={`Explore houses, apartments, plots, land and rental properties available in ${location.name}, Kanyakumari. Verified local listings with clear titles.`}
        path={`/locations/${location.slug}`}
        image={location.image}
      />

      {/* Hero Header with Location Backdrop */}
      <div className="relative bg-slate-950 text-white py-12 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={location.image}
            alt={`${location.name} Kanyakumari real estate`}
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Locations", path: "/locations" },
              { label: location.name }
            ]}
          />

          <div className="mt-4 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>Kanyakumari District</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white">
              Properties in {location.name}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {location.description}
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to={`/properties?location=${location.slug}`}
                className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold text-xs shadow inline-flex items-center gap-2"
              >
                <span>View All in {location.name} ({locationProperties.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/sell-property"
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold text-xs border border-slate-700 inline-flex items-center gap-2"
              >
                <span>List Property in {location.name}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Nearby Landmarks Strip */}
      {location.nearbyLandmarks && (
        <div className="bg-slate-900 text-slate-300 py-3 border-y border-slate-800 text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-3">
            <span className="font-bold text-amber-400">Key Landmarks:</span>
            {location.nearbyLandmarks.map((lm, idx) => (
              <span key={idx} className="bg-slate-800 px-2.5 py-1 rounded-md text-slate-300">
                {lm}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        
        {/* Properties for Sale Section */}
        <section aria-labelledby="sale-heading">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 id="sale-heading" className="text-2xl font-bold font-serif text-slate-900">
                Properties for Sale in {location.name}
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Verified houses, villas, and residential plots available for immediate purchase.
              </p>
            </div>
            {saleProperties.length > 0 && (
              <Link
                to={`/buy?location=${location.slug}`}
                className="text-amber-700 hover:text-amber-800 font-bold text-xs sm:text-sm hidden sm:inline-block"
              >
                View all ({saleProperties.length}) →
              </Link>
            )}
          </div>

          {saleProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {saleProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          ) : (
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 text-center text-slate-600 text-sm">
              No properties for sale currently listed in {location.name}. Check back soon or list your own!
            </div>
          )}
        </section>

        {/* Properties for Rent Section */}
        {rentProperties.length > 0 && (
          <section aria-labelledby="rent-heading">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 id="rent-heading" className="text-2xl font-bold font-serif text-slate-900">
                  Rental Properties in {location.name}
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm mt-1">
                  Homes, apartments, and commercial spaces for rent in {location.name}.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rentProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </section>
        )}

        {/* Location Specific FAQ */}
        <FAQ 
          items={locationFaqs} 
          title={`Frequently Asked Questions about Real Estate in ${location.name}`}
          subtitle={`Important details for buyers, tenants, and investors considering property in ${location.name}.`}
        />

      </div>

      <CTA
        title={`Looking for Real Estate in ${location.name}?`}
        subtitle={`Speak with our local ${location.name} property representative to receive custom recommendations based on your budget.`}
        primaryBtnText="Browse All Properties"
        primaryBtnLink="/properties"
      />
    </>
  );
}
