import React, { useState, useMemo } from "react";
import { Search, HelpCircle, Layers, ShieldCheck, Home, Key, FileText } from "lucide-react";

import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";

import { faqs } from "../data/faqs";
import { getFAQSchema } from "../utils/schema";

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Questions", icon: HelpCircle },
    { id: "buying", label: "Buying Property", icon: Home },
    { id: "renting", label: "Renting & Leases", icon: Key },
    { id: "selling", label: "Selling & Listing", icon: FileText },
    { id: "legal", label: "Legal & Titles", icon: ShieldCheck }
  ];

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      if (selectedCategory !== "all" && faq.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q);
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <SEO
        title="Frequently Asked Questions (FAQ) | Real Estate Kanyakumari"
        description="Comprehensive real estate FAQ covering property documentation, DTCP approval, stamp duty, patta transfer, tenant verification and buying processes in Kanyakumari district."
        path="/faq"
        jsonLd={getFAQSchema(faqs)}
      />

      <div className="bg-slate-100/70 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "FAQ", path: "/faq" }]} />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 mt-2">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Get straightforward answers on buying, selling, renting, legal verifications, and property registrations in Kanyakumari.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="faq-search-input"
            placeholder="Search keywords (e.g. DTCP, Patta, Registration, Deposit)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-300 rounded-2xl text-sm font-medium text-slate-900 shadow-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8 justify-center sm:justify-start">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                id={`faq-cat-btn-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                  isSelected
                    ? "bg-slate-900 text-white border-slate-900 shadow-md"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-amber-400" : "text-slate-400"}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* FAQ List */}
        {filteredFaqs.length > 0 ? (
          <FAQ items={filteredFaqs} title="" subtitle="" />
        ) : (
          <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-3">
            <HelpCircle className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">No Answers Found</h3>
            <p className="text-slate-500 text-xs max-w-sm mx-auto">
              We couldn't find any questions matching "{searchQuery}". Try different keywords or contact our team directly.
            </p>
          </div>
        )}

      </div>

      <CTA
        title="Still Have Questions?"
        subtitle="Our legal and property consultants are available to answer your specific property inquiries."
        primaryBtnText="Contact Advisory Team"
        primaryBtnLink="/contact"
      />
    </>
  );
}
