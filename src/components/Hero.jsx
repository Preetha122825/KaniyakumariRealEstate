import React from "react";
import { Link } from "react-router-dom";
import { MapPin, ShieldCheck, CheckCircle2, Sparkles } from "lucide-react";
import SearchBox from "./SearchBox";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0A192F] text-white pt-12 pb-20 border-b border-slate-900">
      {/* Background imagery with sophisticated navy overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
          alt="Premium real estate in Kanyakumari"
          className="w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/85 to-[#0A192F]/70" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Hero Text */}
        <div className="max-w-3xl mx-auto space-y-3 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#112240] border border-[#C5A059]/40 text-[#C5A059] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kanyakumari District's #1 Real Estate Portal</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Find Your Dream Property in <span className="text-[#C5A059]">Kanyakumari</span>
          </h1>

          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Discover premium houses, luxury villas, DTCP approved residential plots, and prime commercial spaces across Nagercoil and Kanyakumari district.
          </p>
        </div>

        {/* High Density Search Box */}
        <div className="max-w-4xl mx-auto -mb-6">
          <SearchBox />
        </div>

        {/* Quick Location Pills */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300">
          <span className="font-bold text-[#C5A059] uppercase tracking-wider mr-1">Popular:</span>
          {["Nagercoil", "Marthandam", "Kanyakumari", "Thuckalay", "Suchindram", "Colachel"].map((loc) => (
            <Link
              key={loc}
              to={`/locations/${loc.toLowerCase()}`}
              className="px-2.5 py-1 rounded bg-[#112240] hover:bg-[#C5A059] hover:text-[#0A192F] text-slate-200 border border-slate-700 transition-colors font-medium"
            >
              {loc}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
