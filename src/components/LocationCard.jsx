import React from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";

export default function LocationCard({ location }) {
  return (
    <Link
      to={`/locations/${location.slug}`}
      id={`location-card-${location.slug}`}
      className="group relative bg-white rounded-lg overflow-hidden border border-slate-300 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
    >
      {/* Location Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0A192F]">
        <img
          src={location.image}
          alt={`Properties and real estate in ${location.name} Kanyakumari`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/40 to-transparent" />

        {/* Properties Count Badge */}
        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[2px] bg-[#C5A059] text-[#0A192F] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
          {location.propertiesCount} Listings
        </div>

        {/* Location Title */}
        <div className="absolute bottom-2.5 left-3 right-3 text-white">
          <div className="flex items-center gap-1 text-[#C5A059] text-[10px] font-bold uppercase mb-0.5">
            <MapPin className="w-3 h-3" />
            <span>Kanyakumari District</span>
          </div>
          <h3 className="font-bold text-base text-white group-hover:text-[#C5A059] transition-colors leading-tight">
            {location.name}
          </h3>
        </div>
      </div>

      {/* Description & Popular types */}
      <div className="p-3 flex-1 flex flex-col justify-between space-y-2 bg-white">
        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
          {location.tagline}
        </p>

        {location.popularFor && location.popularFor.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {location.popularFor.slice(0, 2).map((item, idx) => (
              <span 
                key={idx} 
                className="inline-block text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between text-xs font-bold text-[#0A192F] pt-2 border-t border-slate-100">
          <span>View {location.name} Listings</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-[#C5A059]" />
        </div>
      </div>
    </Link>
  );
}
