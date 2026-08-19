import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { 
  Filter, 
  Search, 
  ArrowUpDown, 
  RotateCcw, 
  SlidersHorizontal,
  Heart,
  Home,
  CheckCircle2,
  X
} from "lucide-react";

import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import PropertyGrid from "../components/PropertyGrid";
import PropertyFilter from "../components/PropertyFilter";
import Pagination from "../components/Pagination";
import CTA from "../components/CTA";

import { properties } from "../data/properties";
import { locations } from "../data/locations";
import { categories } from "../data/categories";

const ITEMS_PER_PAGE = 6;

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Initialize filters from URL params
  const [filters, setFilters] = useState({
    search: searchParams.get("q") || "",
    purpose: searchParams.get("purpose") || "all",
    location: searchParams.get("location") || "",
    propertyType: searchParams.get("type") || "",
    budget: searchParams.get("budget") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    bedrooms: searchParams.get("bedrooms") || "",
    minArea: searchParams.get("minArea") || "",
    featuredOnly: searchParams.get("featured") === "true",
    verifiedOnly: searchParams.get("verified") === "true",
    favoritesOnly: searchParams.get("favorites") === "true"
  });

  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "newest");

  // Keep state synced if URL params change
  useEffect(() => {
    setFilters({
      search: searchParams.get("q") || "",
      purpose: searchParams.get("purpose") || "all",
      location: searchParams.get("location") || "",
      propertyType: searchParams.get("type") || "",
      budget: searchParams.get("budget") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      bedrooms: searchParams.get("bedrooms") || "",
      minArea: searchParams.get("minArea") || "",
      featuredOnly: searchParams.get("featured") === "true",
      verifiedOnly: searchParams.get("verified") === "true",
      favoritesOnly: searchParams.get("favorites") === "true"
    });
    setCurrentPage(1);
  }, [searchParams]);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);

    const params = new URLSearchParams();
    if (newFilters.search) params.set("q", newFilters.search);
    if (newFilters.purpose && newFilters.purpose !== "all") params.set("purpose", newFilters.purpose);
    if (newFilters.location) params.set("location", newFilters.location);
    if (newFilters.propertyType) params.set("type", newFilters.propertyType);
    if (newFilters.minPrice) params.set("minPrice", newFilters.minPrice);
    if (newFilters.maxPrice) params.set("maxPrice", newFilters.maxPrice);
    if (newFilters.bedrooms) params.set("bedrooms", newFilters.bedrooms);
    if (newFilters.minArea) params.set("minArea", newFilters.minArea);
    if (newFilters.featuredOnly) params.set("featured", "true");
    if (newFilters.verifiedOnly) params.set("verified", "true");
    if (newFilters.favoritesOnly) params.set("favorites", "true");
    if (sortBy !== "newest") params.set("sort", sortBy);

    setSearchParams(params);
  };

  const handleResetFilters = () => {
    const emptyFilters = {
      search: "",
      purpose: "all",
      location: "",
      propertyType: "",
      budget: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      minArea: "",
      featuredOnly: false,
      verifiedOnly: false,
      favoritesOnly: false
    };
    setFilters(emptyFilters);
    setSearchParams(new URLSearchParams());
    setCurrentPage(1);
  };

  // Get favorite IDs from localStorage
  const getFavoriteIds = () => {
    try {
      return JSON.parse(localStorage.getItem("kre_favorites") || "[]");
    } catch {
      return [];
    }
  };

  // Filtered & Sorted Properties computation
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      // Keyword search
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(query);
        const matchesLocation = p.location.toLowerCase().includes(query);
        const matchesLocality = p.locality ? p.locality.toLowerCase().includes(query) : false;
        const matchesDesc = p.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLocation && !matchesLocality && !matchesDesc) {
          return false;
        }
      }

      // Purpose
      if (filters.purpose && filters.purpose !== "all") {
        if (p.purpose !== filters.purpose) return false;
      }

      // Location
      if (filters.location) {
        if (p.locationSlug !== filters.location.toLowerCase() && p.location.toLowerCase() !== filters.location.toLowerCase()) {
          return false;
        }
      }

      // Property Type
      if (filters.propertyType) {
        if (p.propertyType.toLowerCase() !== filters.propertyType.toLowerCase()) {
          return false;
        }
      }

      // Budget presets
      if (filters.budget) {
        if (filters.budget === "under-25l" && p.price > 2500000) return false;
        if (filters.budget === "25l-50l" && (p.price < 2500000 || p.price > 5000000)) return false;
        if (filters.budget === "50l-1cr" && (p.price < 5000000 || p.price > 10000000)) return false;
        if (filters.budget === "above-1cr" && p.price < 10000000) return false;
        if (filters.budget === "under-10k" && p.price > 10000) return false;
        if (filters.budget === "10k-20k" && (p.price < 10000 || p.price > 20000)) return false;
        if (filters.budget === "above-20k" && p.price < 20000) return false;
      }

      // Min / Max Price custom
      if (filters.minPrice && p.price < Number(filters.minPrice)) return false;
      if (filters.maxPrice && p.price > Number(filters.maxPrice)) return false;

      // Bedrooms
      if (filters.bedrooms) {
        if (filters.bedrooms === "4+") {
          if (p.bedrooms < 4) return false;
        } else if (p.bedrooms !== Number(filters.bedrooms)) {
          return false;
        }
      }

      // Min Area
      if (filters.minArea && p.area < Number(filters.minArea)) return false;

      // Badges
      if (filters.featuredOnly && !p.featured) return false;
      if (filters.verifiedOnly && !p.verified) return false;

      // Favorites
      if (filters.favoritesOnly) {
        const favIds = getFavoriteIds();
        if (!favIds.includes(p.id)) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "area-high") return b.area - a.area;
      // Default: newest by ID
      return b.id - a.id;
    });
  }, [filters, sortBy]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
  const paginatedProperties = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProperties.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProperties, currentPage]);

  const activeFilterCount = Object.entries(filters).filter(([key, val]) => {
    if (key === "purpose") return val && val !== "all";
    return Boolean(val);
  }).length;

  return (
    <>
      <SEO
        title="Properties in Kanyakumari | Houses, Plots & Apartments"
        description="Browse all verified houses, apartments, villas, residential plots, land and commercial properties for sale and rent in Kanyakumari district."
        path="/properties"
      />

      <div className="bg-slate-100/60 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Properties", path: "/properties" }]} />
          
          <div className="mt-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
                {filters.favoritesOnly ? "Your Saved Properties" : "Properties in Kanyakumari"}
              </h1>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Showing {filteredProperties.length} verified listings across Kanyakumari district
              </p>
            </div>

            {/* Quick Favorites Toggle button */}
            <button
              type="button"
              id="properties-fav-filter-btn"
              onClick={() => handleFilterChange({ ...filters, favoritesOnly: !filters.favoritesOnly })}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 self-start md:self-auto border ${
                filters.favoritesOnly
                  ? "bg-rose-50 border-rose-300 text-rose-600 shadow-sm"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Heart className={`w-4 h-4 ${filters.favoritesOnly ? "fill-rose-500" : ""}`} />
              <span>{filters.favoritesOnly ? "Show All Properties" : "Saved Properties Only"}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Sort Controls Bar */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Keyword Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="properties-search-input"
              placeholder="Search by title, location or locality..."
              value={filters.search}
              onChange={(e) => handleFilterChange({ ...filters, search: e.target.value })}
              className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => handleFilterChange({ ...filters, search: "" })}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between w-full md:w-auto gap-3">
            {/* Mobile Filter Toggle */}
            <button
              type="button"
              id="mobile-filter-open-btn"
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4 text-amber-400" />
              <span>Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
            </button>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2 ml-auto">
              <label htmlFor="properties-sort-select" className="text-xs font-semibold text-slate-600 hidden sm:inline whitespace-nowrap">
                Sort by:
              </label>
              <div className="relative">
                <select
                  id="properties-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="pl-3 pr-8 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  <option value="newest">Newest Listed</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="area-high">Area: Largest First</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Active Filter Badges */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs text-slate-500 font-semibold">Active Filters:</span>
            {filters.search && (
              <span className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-900 text-xs px-2.5 py-1 rounded-lg">
                <span>Keyword: "{filters.search}"</span>
                <button type="button" onClick={() => handleFilterChange({ ...filters, search: "" })}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.purpose && filters.purpose !== "all" && (
              <span className="inline-flex items-center gap-1 bg-slate-100 border border-slate-200 text-slate-900 text-xs px-2.5 py-1 rounded-lg capitalize">
                <span>Purpose: {filters.purpose === "sale" ? "For Sale" : "For Rent"}</span>
                <button type="button" onClick={() => handleFilterChange({ ...filters, purpose: "all" })}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.location && (
              <span className="inline-flex items-center gap-1 bg-slate-100 border border-slate-200 text-slate-900 text-xs px-2.5 py-1 rounded-lg capitalize">
                <span>Location: {filters.location}</span>
                <button type="button" onClick={() => handleFilterChange({ ...filters, location: "" })}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.propertyType && (
              <span className="inline-flex items-center gap-1 bg-slate-100 border border-slate-200 text-slate-900 text-xs px-2.5 py-1 rounded-lg capitalize">
                <span>Type: {filters.propertyType}</span>
                <button type="button" onClick={() => handleFilterChange({ ...filters, propertyType: "" })}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.bedrooms && (
              <span className="inline-flex items-center gap-1 bg-slate-100 border border-slate-200 text-slate-900 text-xs px-2.5 py-1 rounded-lg">
                <span>{filters.bedrooms} BHK</span>
                <button type="button" onClick={() => handleFilterChange({ ...filters, bedrooms: "" })}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs text-amber-700 hover:text-amber-800 font-bold underline ml-1"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Main Grid & Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24">
              <PropertyFilter
                filters={filters}
                onChange={handleFilterChange}
                onReset={handleResetFilters}
                totalResults={filteredProperties.length}
              />
            </div>
          </aside>

          {/* Property Cards Grid */}
          <div className="lg:col-span-3">
            <PropertyGrid
              properties={paginatedProperties}
              emptyTitle="No Properties Match Your Search"
              emptyMessage="We could not find any properties matching all selected criteria. Try adjusting your filters or resetting."
            />

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(p) => setCurrentPage(p)}
            />
          </div>

        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl max-h-[90vh] overflow-hidden flex flex-col animate-slideUp">
            <PropertyFilter
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
              totalResults={filteredProperties.length}
              isMobileDrawer={true}
              onCloseMobile={() => setIsMobileFilterOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <CTA />
    </>
  );
}
