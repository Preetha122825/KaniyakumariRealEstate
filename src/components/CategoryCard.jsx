import React from "react";
import { Link } from "react-router-dom";
import { 
  Home, 
  Building2, 
  Castle, 
  Layers, 
  Trees, 
  Store,
  ArrowRight
} from "lucide-react";

export default function CategoryCard({ category }) {
  const iconMap = {
    Home: Home,
    Building2: Building2,
    Castle: Castle,
    Layers: Layers,
    Trees: Trees,
    Store: Store
  };

  const IconComponent = iconMap[category.icon] || Home;

  return (
    <Link
      to={`/properties?type=${category.type}`}
      id={`category-card-${category.slug}`}
      className="group relative bg-white rounded-lg overflow-hidden border border-slate-300 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
    >
      {/* Category Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0A192F]">
        <img
          src={category.image}
          alt={`${category.name} in Kanyakumari`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/40 to-transparent" />
        
        {/* Floating Icon */}
        <div className="absolute top-2.5 left-2.5 w-8 h-8 rounded bg-[#C5A059] text-[#0A192F] flex items-center justify-center shadow font-bold">
          <IconComponent className="w-4 h-4" />
        </div>

        {/* Count Badge */}
        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[2px] bg-[#0A192F]/90 text-[#C5A059] text-[10px] font-bold uppercase tracking-wider">
          {category.count}+ Listings
        </div>

        {/* Bottom Title on Image */}
        <div className="absolute bottom-2.5 left-3 right-3 text-white">
          <h3 className="font-bold text-base group-hover:text-[#C5A059] transition-colors leading-tight">
            {category.name}
          </h3>
        </div>
      </div>

      {/* Description & Link */}
      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2 bg-white">
        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
          {category.description}
        </p>
        <div className="flex items-center text-xs font-bold text-[#0A192F] group-hover:text-[#C5A059] transition-colors gap-1 pt-2 border-t border-slate-100">
          <span>Explore {category.name}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
