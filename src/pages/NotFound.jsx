import React from "react";
import { Link } from "react-router-dom";
import { Home, Search, MapPin, ArrowLeft } from "lucide-react";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found (404) | Kanyakumari Real Estate"
        description="The page you are looking for does not exist on Kanyakumari Real Estate."
        noindex={true}
      />

      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full text-center space-y-6 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-amber-100 text-amber-700 font-extrabold text-3xl font-serif">
            404
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              Page Not Found
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              We couldn't find the page or property you were looking for. It may have moved or been taken off the market.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              to="/properties"
              className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Browse All Properties</span>
            </Link>

            <Link
              to="/"
              className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Home className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
