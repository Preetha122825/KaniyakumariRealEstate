import React from "react";
import { Link } from "react-router-dom";
import { 
  ShieldCheck, 
  MapPin, 
  Award, 
  Users, 
  Target, 
  Eye, 
  CheckCircle2, 
  PhoneCall, 
  Building2,
  Sparkles,
  ArrowRight
} from "lucide-react";

import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import CTA from "../components/CTA";
import { business } from "../config/business";
import { locations } from "../data/locations";

export default function About() {
  return (
    <>
      <SEO
        title="About Us | Trusted Kanyakumari Property Advisors"
        description="Learn about Kanyakumari Real Estate, our mission, verified listing standards, and deep local expertise across Nagercoil, Marthandam, and Kanyakumari district."
        path="/about"
      />

      {/* Hero */}
      <div className="bg-slate-900 text-white py-14 sm:py-18 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={[{ label: "About Us", path: "/about" }]} />
          
          <div className="mt-4 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-amber-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Rooted in Kanyakumari District</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white leading-tight">
              About Kanyakumari Real Estate
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We are a dedicated local property advisory and listing platform committed to bringing transparency, document verification, and genuine local guidance to the real estate landscape of Kanyakumari district.
            </p>
          </div>
        </div>
      </div>

      {/* Story & Foundation Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Our Story</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              Connecting People with Their Dream Land & Homes in Kanyakumari
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Kanyakumari is one of Tamil Nadu's most picturesque and high-potential regions—blessed with the Arabian Sea, Indian Ocean, Western Ghats, and vibrant commercial centers like Nagercoil and Marthandam.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              However, navigating property transactions has traditionally been filled with opacity, unclear document histories, and inflated broker fees. We established <strong>Kanyakumari Real Estate</strong> to change this—offering a verified, digital-first portal with deep ground-level legal checks.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-2xl font-extrabold text-amber-600 font-serif">100%</span>
                <p className="text-xs font-semibold text-slate-800 mt-1">Verified Documentation</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-2xl font-extrabold text-amber-600 font-serif">8+</span>
                <p className="text-xs font-semibold text-slate-800 mt-1">Town Centers Covered</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop"
                alt="Modern villa in Kanyakumari"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-xl hidden sm:block max-w-xs">
              <p className="text-xs font-medium text-slate-300">
                "Our promise: Every listing on our platform has been personally verified for encumbrance and title authenticity."
              </p>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-serif text-white">Our Mission</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              To provide individuals, families, NRIs, and investors with a transparent, verified, and hassle-free marketplace to discover, buy, sell, and rent properties across Kanyakumari district.
            </p>
          </div>

          <div className="bg-amber-500 text-slate-950 rounded-3xl p-8 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-slate-950/10 text-slate-950 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-serif text-slate-950">Our Vision</h3>
            <p className="text-slate-900 text-sm font-medium leading-relaxed">
              To be the most trusted, reliable, and accessible real estate brand in Southern Tamil Nadu, fostering ethical development and sustainable property ownership.
            </p>
          </div>
        </div>

        {/* Areas We Serve */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              Areas & Towns We Serve
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Active on-ground field advisory teams stationed across all key corridors in Kanyakumari.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {locations.map((loc) => (
              <Link
                key={loc.id}
                to={`/locations/${loc.slug}`}
                className="p-4 rounded-2xl bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 transition-all text-center group"
              >
                <MapPin className="w-5 h-5 text-amber-600 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-slate-900 text-sm group-hover:text-amber-800">{loc.name}</h4>
                <span className="text-[11px] text-slate-500">{loc.propertiesCount} listings</span>
              </Link>
            ))}
          </div>
        </div>

      </div>

      <CTA
        title="Ready to Start Your Property Search in Kanyakumari?"
        subtitle="Browse verified residential and commercial listings or contact our local advisory desk directly."
        primaryBtnText="Browse Properties"
        primaryBtnLink="/properties"
      />
    </>
  );
}
