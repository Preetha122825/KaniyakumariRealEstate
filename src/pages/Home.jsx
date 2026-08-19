import React from "react";
import { Link } from "react-router-dom";
import { 
  ShieldCheck, 
  MapPin, 
  BadgeCheck, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Award,
  PlusCircle
} from "lucide-react";

import SEO from "../components/SEO";
import Hero from "../components/Hero";
import PropertyCard from "../components/PropertyCard";
import CategoryCard from "../components/CategoryCard";
import LocationCard from "../components/LocationCard";
import TestimonialCard from "../components/TestimonialCard";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";

import { properties } from "../data/properties";
import { categories } from "../data/categories";
import { locations } from "../data/locations";
import { testimonials } from "../data/testimonials";
import { faqs } from "../data/faqs";
import { getRealEstateAgentSchema } from "../utils/schema";

export default function Home() {
  const featuredProperties = properties.filter((p) => p.featured).slice(0, 6);
  const latestProperties = properties.slice(0, 6);

  return (
    <>
      <SEO
        title="Buy, Rent & Sell Properties in Kanyakumari"
        description="Find verified houses, apartments, villas, plots, and commercial properties for sale and rent across Nagercoil and Kanyakumari district."
        path="/"
        jsonLd={getRealEstateAgentSchema()}
      />

      {/* Hero Section with Search Form */}
      <Hero />

      {/* 1. Property Categories Section */}
      <section className="py-10 sm:py-12 bg-white border-b border-slate-300" aria-labelledby="categories-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
            <div>
              <h2 id="categories-heading" className="text-xl sm:text-2xl font-bold text-[#0A192F] border-l-4 border-[#C5A059] pl-3">
                Property Categories
              </h2>
              <p className="text-slate-500 text-xs mt-1 pl-4">
                Explore residential, commercial, and agricultural investment opportunities in Kanyakumari.
              </p>
            </div>
            <Link
              to="/properties"
              className="text-xs font-bold text-[#C5A059] hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Properties Section (High Density Grid) */}
      <section className="py-10 sm:py-12 bg-slate-100 border-b border-slate-300" aria-labelledby="featured-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-300 gap-2">
            <div>
              <h2 id="featured-heading" className="text-xl sm:text-2xl font-bold text-[#0A192F] border-l-4 border-[#C5A059] pl-3">
                Featured Properties
              </h2>
              <p className="text-slate-500 text-xs mt-1 pl-4">
                Verified prime properties with clear titles and immediate registration readiness.
              </p>
            </div>
            <Link
              to="/buy"
              className="text-xs font-bold text-[#0A192F] hover:text-[#C5A059] inline-flex items-center gap-1 self-start sm:self-auto transition-colors"
            >
              <span>View All Featured →</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="py-12 bg-[#0A192F] text-white border-b border-slate-900" aria-labelledby="why-us-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 id="why-us-heading" className="text-xl sm:text-2xl font-bold text-white uppercase tracking-tight">
              Why Choose <span className="text-[#C5A059]">Kanyakumari Real Estate</span>
            </h2>
            <p className="text-slate-300 text-xs mt-1">
              Local market intelligence, verified documentation, and transparent transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card 1 */}
            <div className="bg-[#112240] border border-slate-700/80 rounded-lg p-5 hover:border-[#C5A059]/60 transition-all">
              <div className="w-10 h-10 rounded bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mb-3">
                <BadgeCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-sm mb-1.5">100% Verified Titles</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Complete DTCP, panchayat approvals, patta ownership, and EC checks prior to listing.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#112240] border border-slate-700/80 rounded-lg p-5 hover:border-[#C5A059]/60 transition-all">
              <div className="w-10 h-10 rounded bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mb-3">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-sm mb-1.5">Hyper-Local Intelligence</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Ground-level understanding of Nagercoil, Marthandam, Thuckalay, and coastal valuations.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#112240] border border-slate-700/80 rounded-lg p-5 hover:border-[#C5A059]/60 transition-all">
              <div className="w-10 h-10 rounded bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mb-3">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-sm mb-1.5">Zero Hidden Charges</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Direct seller contact, upfront genuine pricing, and zero undisclosed commission fees.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#112240] border border-slate-700/80 rounded-lg p-5 hover:border-[#C5A059]/60 transition-all">
              <div className="w-10 h-10 rounded bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mb-3">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-sm mb-1.5">End-to-End Support</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Dedicated advisor accompaniment from initial site visit to legal sub-registrar execution.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Popular Locations Section */}
      <section className="py-10 sm:py-12 bg-white border-b border-slate-300" aria-labelledby="locations-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-200 gap-2">
            <div>
              <h2 id="locations-heading" className="text-xl sm:text-2xl font-bold text-[#0A192F] border-l-4 border-[#C5A059] pl-3">
                Prime Locations in Kanyakumari
              </h2>
              <p className="text-slate-500 text-xs mt-1 pl-4">
                Explore listings across key town hubs and emerging residential suburbs.
              </p>
            </div>
            <Link
              to="/locations"
              className="text-xs font-bold text-[#C5A059] hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
            >
              <span>View All 8 Locations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {locations.map((loc) => (
              <LocationCard key={loc.id} location={loc} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Latest Properties Section */}
      <section className="py-10 sm:py-12 bg-slate-100 border-b border-slate-300" aria-labelledby="latest-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2 border-b border-slate-300 gap-2">
            <div>
              <h2 id="latest-heading" className="text-xl sm:text-2xl font-bold text-[#0A192F] border-l-4 border-[#C5A059] pl-3">
                Latest Property Listings
              </h2>
              <p className="text-slate-500 text-xs mt-1 pl-4">
                Newly listed houses, plots, villas, and commercial rentals.
              </p>
            </div>
            <Link
              to="/properties"
              className="px-3 py-1.5 bg-[#0A192F] hover:bg-[#112240] text-white rounded text-xs font-bold transition-colors inline-flex items-center gap-1.5"
            >
              <span>Explore All Properties</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sell Property Banner Card */}
      <section className="py-8 bg-white border-b border-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0A192F] text-white rounded-lg p-6 sm:p-8 border-2 border-[#C5A059]/50 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <span className="px-2.5 py-0.5 bg-[#C5A059] text-[#0A192F] font-extrabold text-[10px] uppercase rounded-[2px] inline-block tracking-wider">
                For Property Owners & Builders
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Looking to Sell or Lease Your Property in Kanyakumari?
              </h2>
              <p className="text-slate-300 text-xs max-w-xl">
                Get discovered by thousands of verified local & NRI buyers. We handle inquiries, schedule site visits, and coordinate documents.
              </p>
            </div>
            <Link
              to="/sell-property"
              id="home-sell-cta-btn"
              className="px-5 py-2.5 bg-[#C5A059] hover:bg-[#b59049] text-[#0A192F] font-bold text-xs uppercase tracking-wider rounded shadow transition-all flex items-center gap-2 flex-shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List Your Property Now</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="py-10 sm:py-12 bg-slate-100 border-b border-slate-300" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 id="testimonials-heading" className="text-xl sm:text-2xl font-bold text-[#0A192F]">
              Client Testimonials
            </h2>
            <p className="text-slate-500 text-xs mt-1">
              Feedback from property buyers, sellers, and NRI investors in Kanyakumari.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <FAQ items={faqs.slice(0, 6)} />

      {/* 9. Final CTA */}
      <CTA />
    </>
  );
}
