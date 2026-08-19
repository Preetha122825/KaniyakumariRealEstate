import React from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight, Building2, Trees, Compass } from "lucide-react";

import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import LocationCard from "../components/LocationCard";
import CTA from "../components/CTA";

import { locations } from "../data/locations";

export default function Locations() {
  return (
    <>
      <SEO
        title="Popular Locations in Kanyakumari District"
        description="Explore top real estate investment hubs in Kanyakumari including Nagercoil, Marthandam, Thuckalay, Kanyakumari town, Colachel, Kuzhithurai, Padmanabhapuram, and Suchindram."
        path="/locations"
      />

      {/* Header */}
      <div className="bg-slate-100/70 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Locations", path: "/locations" }]} />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 mt-2">
            Real Estate Hubs in Kanyakumari District
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-3xl">
            Choose your preferred town or neighborhood in Kanyakumari district to explore available houses, residential plots, apartments, and commercial real estate.
          </p>
        </div>
      </div>

      {/* Grid of Locations */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {locations.map((loc) => (
            <LocationCard key={loc.id} location={loc} />
          ))}
        </div>

        {/* Informative District Overview */}
        <div className="mt-16 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-serif">Commercial Capitals</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Nagercoil and Marthandam offer dense high-street commerce, banking, top-tier schools, healthcare, and excellent capital appreciation for commercial buildings and gated flats.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-serif">Coastal Corridors</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Kanyakumari town and Colachel coast provide picturesque seaside cottages, tourism-ready land for resorts and homestays, and refreshing maritime breezes.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Trees className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-serif">Heritage & Nature Enclaves</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Padmanabhapuram, Kuzhithurai, and Suchindram feature rich cultural history, lush coconut groves, riverbanks, and calm suburban environments ideal for independent residences.
            </p>
          </div>
        </div>
      </div>

      <CTA />
    </>
  );
}
