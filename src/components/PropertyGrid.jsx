import React from "react";
import PropertyCard from "./PropertyCard";
import { Home, SearchX } from "lucide-react";
import { Link } from "react-router-dom";

export default function PropertyGrid({ 
  properties = [], 
  loading = false, 
  emptyTitle = "No Properties Found", 
  emptyMessage = "Try adjusting your search filters, budget range, or location to see available properties.",
  onFavoriteChange 
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="bg-white rounded-2xl p-4 border border-slate-200 animate-pulse space-y-4">
            <div className="bg-slate-200 h-48 rounded-xl w-full" />
            <div className="space-y-2">
              <div className="bg-slate-200 h-4 w-3/4 rounded" />
              <div className="bg-slate-200 h-4 w-1/2 rounded" />
            </div>
            <div className="h-8 bg-slate-200 rounded w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (!properties || properties.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center my-6 max-w-xl mx-auto shadow-sm">
        <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <SearchX className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{emptyTitle}</h3>
        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
          {emptyMessage}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/properties"
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            Clear All Filters
          </Link>
          <Link
            to="/sell-property"
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-semibold rounded-xl transition-colors"
          >
            List a Property
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard 
          key={property.id} 
          property={property} 
          onFavoriteChange={onFavoriteChange}
        />
      ))}
    </div>
  );
}
