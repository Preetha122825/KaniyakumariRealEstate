import React, { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";

import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import PropertyGrid from "../components/PropertyGrid";
import PropertyFilter from "../components/PropertyFilter";
import Pagination from "../components/Pagination";
import CTA from "../components/CTA";

import { properties } from "../data/properties";

const ITEMS_PER_PAGE = 6;

export default function Rent() {
  const [searchParams] = useSearchParams();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [filters, setFilters] = useState({
    purpose: "rent",
    location: searchParams.get("location") || "",
    propertyType: searchParams.get("type") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    bedrooms: searchParams.get("bedrooms") || "",
    minArea: searchParams.get("minArea") || "",
    featuredOnly: searchParams.get("featured") === "true",
    verifiedOnly: searchParams.get("verified") === "true"
  });

  const [sortBy, setSortBy] = useState("newest");

  const handleFilterChange = (newFilters) => {
    setFilters({ ...newFilters, purpose: "rent" });
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({
      purpose: "rent",
      location: "",
      propertyType: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      minArea: "",
      featuredOnly: false,
      verifiedOnly: false
    });
    setCurrentPage(1);
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      if (p.purpose !== "rent") return false;

      if (filters.location && p.locationSlug !== filters.location.toLowerCase() && p.location.toLowerCase() !== filters.location.toLowerCase()) {
        return false;
      }
      if (filters.propertyType && p.propertyType.toLowerCase() !== filters.propertyType.toLowerCase()) {
        return false;
      }
      if (filters.minPrice && p.price < Number(filters.minPrice)) return false;
      if (filters.maxPrice && p.price > Number(filters.maxPrice)) return false;
      if (filters.bedrooms && p.bedrooms !== Number(filters.bedrooms)) return false;
      if (filters.minArea && p.area < Number(filters.minArea)) return false;
      if (filters.featuredOnly && !p.featured) return false;
      if (filters.verifiedOnly && !p.verified) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return b.id - a.id;
    });
  }, [filters, sortBy]);

  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
  const paginatedProperties = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProperties.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProperties, currentPage]);

  return (
    <>
      <SEO
        title="Properties for Rent in Kanyakumari"
        description="Find verified rental houses, 2BHK/3BHK flats, furnished apartments and commercial shop spaces for rent across Kanyakumari district."
        path="/rent"
      />

      <div className="bg-slate-100/70 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Rent Property", path: "/rent" }]} />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 mt-2">
            Properties for Rent in Kanyakumari
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Browse furnished and unfurnished independent houses, flats, and commercial properties for rent with transparent terms.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4 text-amber-400" />
            <span>Filters</span>
          </button>

          <div className="text-xs text-slate-500 font-medium ml-auto">
            Showing <strong className="text-slate-900">{filteredProperties.length}</strong> rental listings
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="pl-3 pr-8 py-2 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-amber-500 cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Monthly Rent: Low to High</option>
              <option value="price-high">Monthly Rent: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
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

          <div className="lg:col-span-3">
            <PropertyGrid
              properties={paginatedProperties}
              emptyTitle="No Rental Properties Found"
              emptyMessage="We could not find any rental properties matching your filters. Try clearing some options."
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(p) => setCurrentPage(p)}
            />
          </div>
        </div>
      </div>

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

      <CTA
        title="Have a Property to Rent Out?"
        subtitle="Connect with verified tenants, working professionals, and families in Kanyakumari quickly."
        primaryBtnText="List for Rent"
        primaryBtnLink="/sell-property"
      />
    </>
  );
}
