import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { locations } from "../data/locations";
import { categories } from "../data/categories";

export default function SearchBox({ className = "" }) {
  const navigate = useNavigate();

  const [purpose, setPurpose] = useState("sale");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [budget, setBudget] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (purpose && purpose !== "all") params.set("purpose", purpose);
    if (location) params.set("location", location);
    if (propertyType) params.set("type", propertyType);
    if (budget) params.set("budget", budget);

    navigate(`/properties?${params.toString()}`);
  };

  return (
    <form 
      onSubmit={handleSearch}
      id="main-search-form"
      className={`bg-white rounded-lg p-5 shadow-xl border border-slate-300 ${className}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
        {/* Purpose */}
        <div className="flex flex-col gap-1 text-left">
          <label htmlFor="search-purpose" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            Purpose
          </label>
          <select
            id="search-purpose"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded px-3 py-2.5 text-sm text-[#111827] font-semibold focus:border-[#0A192F] focus:ring-1 focus:ring-[#0A192F] outline-none cursor-pointer"
          >
            <option value="sale">Buy Property</option>
            <option value="rent">Rent Property</option>
            <option value="all">All Purpose</option>
          </select>
        </div>

        {/* Location */}
        <div className="flex flex-col gap-1 text-left">
          <label htmlFor="search-location" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            Location
          </label>
          <select
            id="search-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded px-3 py-2.5 text-sm text-[#111827] font-medium focus:border-[#0A192F] focus:ring-1 focus:ring-[#0A192F] outline-none cursor-pointer"
          >
            <option value="">Select Location</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.slug}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>

        {/* Property Type */}
        <div className="flex flex-col gap-1 text-left">
          <label htmlFor="search-type" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            Property Type
          </label>
          <select
            id="search-type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded px-3 py-2.5 text-sm text-[#111827] font-medium focus:border-[#0A192F] focus:ring-1 focus:ring-[#0A192F] outline-none cursor-pointer"
          >
            <option value="">Any Type</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.type}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Budget */}
        <div className="flex flex-col gap-1 text-left">
          <label htmlFor="search-budget" className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            Budget
          </label>
          <select
            id="search-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded px-3 py-2.5 text-sm text-[#111827] font-medium focus:border-[#0A192F] focus:ring-1 focus:ring-[#0A192F] outline-none cursor-pointer"
          >
            <option value="">Min - Max</option>
            {purpose === "rent" ? (
              <>
                <option value="under-10k">Under ₹10,000 / mo</option>
                <option value="10k-20k">₹10,000 - ₹20,000 / mo</option>
                <option value="above-20k">Above ₹20,000 / mo</option>
              </>
            ) : (
              <>
                <option value="under-25l">Under ₹25 Lakhs</option>
                <option value="25l-50l">₹20L - ₹50L</option>
                <option value="50l-1cr">₹50L - ₹1 Crore</option>
                <option value="above-1cr">Above ₹1 Crore</option>
              </>
            )}
          </select>
        </div>

        {/* Submit button in Navy */}
        <div>
          <button
            type="submit"
            id="hero-search-submit-btn"
            className="w-full h-[42px] bg-[#0A192F] hover:bg-[#112240] text-white font-bold text-sm rounded shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#C5A059]" />
            <span>Search</span>
          </button>
        </div>
      </div>
    </form>
  );
}
