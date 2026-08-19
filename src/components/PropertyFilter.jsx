import React from "react";
import { 
  Filter, 
  RotateCcw, 
  MapPin, 
  Home, 
  Maximize2,
  X 
} from "lucide-react";
import { locations } from "../data/locations";
import { categories } from "../data/categories";

export default function PropertyFilter({
  filters,
  onChange,
  onReset,
  totalResults = 0,
  isMobileDrawer = false,
  onCloseMobile
}) {
  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className={`bg-white rounded-lg border border-slate-300 p-4 shadow-sm space-y-4 ${isMobileDrawer ? "max-h-[85vh] overflow-y-auto" : ""}`}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#C5A059]" />
          <h3 className="font-bold text-[#0A192F] text-sm uppercase tracking-wide">Filter Properties</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            id="filter-reset-btn"
            className="text-[11px] font-bold text-slate-500 hover:text-[#C5A059] flex items-center gap-1 transition-colors uppercase"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
          {isMobileDrawer && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1 rounded hover:bg-slate-100 text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Purpose: Buy / Rent / All */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          Purpose
        </label>
        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded text-xs font-bold">
          <button
            type="button"
            onClick={() => handleChange("purpose", "all")}
            className={`py-1.5 rounded transition-all ${
              filters.purpose === "all" || !filters.purpose
                ? "bg-[#0A192F] text-white shadow-sm"
                : "text-slate-600 hover:text-[#0A192F]"
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => handleChange("purpose", "sale")}
            className={`py-1.5 rounded transition-all ${
              filters.purpose === "sale"
                ? "bg-[#0A192F] text-[#C5A059] shadow-sm font-bold"
                : "text-slate-600 hover:text-[#0A192F]"
            }`}
          >
            Buy
          </button>
          <button
            type="button"
            onClick={() => handleChange("purpose", "rent")}
            className={`py-1.5 rounded transition-all ${
              filters.purpose === "rent"
                ? "bg-[#0A192F] text-[#C5A059] shadow-sm font-bold"
                : "text-slate-600 hover:text-[#0A192F]"
            }`}
          >
            Rent
          </button>
        </div>
      </div>

      {/* Location Dropdown */}
      <div className="space-y-1.5">
        <label htmlFor="filter-location" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          Location
        </label>
        <div className="relative">
          <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            id="filter-location"
            value={filters.location || ""}
            onChange={(e) => handleChange("location", e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded text-xs font-semibold text-slate-800 focus:border-[#0A192F] focus:ring-1 focus:ring-[#0A192F] outline-none cursor-pointer"
          >
            <option value="">All Locations in Kanyakumari</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.slug}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Property Type Dropdown */}
      <div className="space-y-1.5">
        <label htmlFor="filter-type" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          Property Type
        </label>
        <div className="relative">
          <Home className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            id="filter-type"
            value={filters.propertyType || ""}
            onChange={(e) => handleChange("propertyType", e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded text-xs font-semibold text-slate-800 focus:border-[#0A192F] focus:ring-1 focus:ring-[#0A192F] outline-none cursor-pointer"
          >
            <option value="">All Types</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.type}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bedrooms Filter */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          Bedrooms
        </label>
        <div className="flex gap-1">
          {["any", "1", "2", "3", "4+"].map((bed) => {
            const isSelected = (filters.bedrooms === bed) || (!filters.bedrooms && bed === "any");
            return (
              <button
                key={bed}
                type="button"
                id={`filter-bed-${bed}`}
                onClick={() => handleChange("bedrooms", bed === "any" ? "" : bed)}
                className={`flex-1 py-1.5 rounded text-xs font-bold border transition-all ${
                  isSelected
                    ? "bg-[#0A192F] text-[#C5A059] border-[#0A192F]"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                }`}
              >
                {bed === "any" ? "Any" : `${bed} BHK`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          Price Range (₹)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="filter-min-price" className="sr-only">Min Price</label>
            <input
              type="number"
              id="filter-min-price"
              placeholder="Min Price"
              value={filters.minPrice || ""}
              onChange={(e) => handleChange("minPrice", e.target.value)}
              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded text-xs font-medium text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="filter-max-price" className="sr-only">Max Price</label>
            <input
              type="number"
              id="filter-max-price"
              placeholder="Max Price"
              value={filters.maxPrice || ""}
              onChange={(e) => handleChange("maxPrice", e.target.value)}
              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded text-xs font-medium text-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Min Area (sq.ft) */}
      <div className="space-y-1.5">
        <label htmlFor="filter-min-area" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          Min Area (sq.ft)
        </label>
        <div className="relative">
          <Maximize2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="number"
            id="filter-min-area"
            placeholder="e.g. 1200"
            value={filters.minArea || ""}
            onChange={(e) => handleChange("minArea", e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded text-xs font-medium text-slate-900"
          />
        </div>
      </div>

      {/* Only Verified or Featured Checkbox */}
      <div className="pt-2 border-t border-slate-200 space-y-1.5">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={!!filters.featuredOnly}
            onChange={(e) => handleChange("featuredOnly", e.target.checked)}
            className="rounded text-[#0A192F] focus:ring-[#C5A059] w-3.5 h-3.5"
          />
          <span>Featured Listings Only</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={!!filters.verifiedOnly}
            onChange={(e) => handleChange("verifiedOnly", e.target.checked)}
            className="rounded text-[#0A192F] focus:ring-[#C5A059] w-3.5 h-3.5"
          />
          <span>Verified Title Only</span>
        </label>
      </div>

      {/* Bottom Result Count indicator */}
      <div className="pt-2 text-center text-xs font-medium text-slate-500 border-t border-slate-200">
        Results: <strong className="text-[#0A192F] font-bold">{totalResults}</strong> properties
      </div>

      {isMobileDrawer && (
        <button
          type="button"
          onClick={onCloseMobile}
          className="w-full py-2.5 bg-[#0A192F] text-[#C5A059] font-bold text-xs uppercase tracking-wider rounded shadow"
        >
          Apply Filters ({totalResults} found)
        </button>
      )}
    </div>
  );
}
