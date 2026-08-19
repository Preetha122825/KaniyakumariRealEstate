import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Heart, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize2, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from "lucide-react";
import { formatPrice, formatArea } from "../utils/slugify";

export default function PropertyCard({ property, onFavoriteChange }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    try {
      const favs = JSON.parse(localStorage.getItem("kre_favorites") || "[]");
      setIsFavorite(favs.includes(property.id));
    } catch {
      setIsFavorite(false);
    }
  }, [property.id]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const favs = JSON.parse(localStorage.getItem("kre_favorites") || "[]");
      let updated;
      if (favs.includes(property.id)) {
        updated = favs.filter(id => id !== property.id);
        setIsFavorite(false);
      } else {
        updated = [...favs, property.id];
        setIsFavorite(true);
      }
      localStorage.setItem("kre_favorites", JSON.stringify(updated));
      window.dispatchEvent(new Event("favorites-updated"));
      if (onFavoriteChange) onFavoriteChange(property.id, !isFavorite);
    } catch (err) {
      console.error("Favorite storage error:", err);
    }
  };

  const mainImage = property.images && property.images.length > 0 
    ? property.images[0] 
    : "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800&auto=format&fit=crop";

  const altText = `${property.title} in ${property.location} Kanyakumari`;

  return (
    <article 
      id={`property-card-${property.id}`}
      className="bg-white rounded-lg overflow-hidden border border-slate-300 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col group"
    >
      {/* Image Container with Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
        <img
          src={mainImage}
          alt={altText}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Top-left Badges (Gold & Navy) */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
          {property.featured ? (
            <span className="bg-[#C5A059] text-[#0A192F] text-[10px] font-extrabold uppercase px-2 py-1 rounded-[2px] shadow-sm tracking-wider">
              Featured
            </span>
          ) : (
            <span className={`text-[10px] font-extrabold uppercase px-2 py-1 rounded-[2px] shadow-sm tracking-wider ${
              property.purpose === "sale" 
                ? "bg-[#0A192F] text-white" 
                : "bg-emerald-700 text-white"
            }`}>
              {property.purpose === "sale" ? "For Sale" : "For Rent"}
            </span>
          )}
          {property.verified && (
            <span className="bg-[#0A192F]/90 text-[#C5A059] text-[10px] font-bold px-1.5 py-0.5 rounded-[2px] flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={toggleFavorite}
          id={`fav-btn-${property.id}`}
          aria-label={isFavorite ? `Remove ${property.title} from favorites` : `Save ${property.title} to favorites`}
          className="absolute top-2.5 right-2.5 p-1.5 rounded bg-white/90 hover:bg-white text-slate-700 hover:text-rose-600 shadow-sm transition-transform active:scale-90 z-10"
        >
          <Heart 
            className={`w-4 h-4 transition-colors ${
              isFavorite ? "fill-rose-600 text-rose-600" : "text-slate-600"
            }`} 
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Price */}
          <div className="text-[#0A192F] text-xl font-extrabold tracking-tight mb-1">
            {formatPrice(property.price, property.purpose)}
          </div>

          {/* Title */}
          <h3 className="font-semibold text-base text-[#111827] group-hover:text-[#0A192F] transition-colors line-clamp-1">
            <Link to={`/properties/${property.slug}`} className="focus:outline-none hover:underline">
              {property.title}
            </Link>
          </h3>

          {/* Location */}
          <div className="flex items-center gap-1 text-slate-500 text-[13px] mt-1">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
            <span className="truncate">{property.locality ? `${property.locality}, ${property.location}` : `${property.location}, Kanyakumari`}</span>
          </div>
        </div>

        {/* Card Specs */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span>
            <b className="text-[#0A192F] font-bold">{property.bedrooms > 0 ? property.bedrooms : "—"}</b> Beds
          </span>
          <span>
            <b className="text-[#0A192F] font-bold">{property.bathrooms > 0 ? property.bathrooms : "—"}</b> Baths
          </span>
          <span>
            <b className="text-[#0A192F] font-bold">{property.area}</b> sq.ft
          </span>
        </div>

        {/* View Details Button */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 font-mono">
            REF: KRE-{property.id.toString().padStart(3, '0')}
          </span>
          <Link
            to={`/properties/${property.slug}`}
            id={`view-details-${property.slug}`}
            className="text-xs font-bold text-[#0A192F] hover:text-[#C5A059] flex items-center gap-1 transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
