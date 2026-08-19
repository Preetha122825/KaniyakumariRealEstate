import React from "react";
import { Link } from "react-router-dom";
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  ArrowRight
} from "lucide-react";
import { business } from "../config/business";
import { locations } from "../data/locations";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A192F] text-slate-300 border-t-2 border-[#C5A059]/40" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand & Overview Column */}
          <div className="lg:col-span-2 space-y-3">
            <Link to="/" id="footer-brand-logo" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-[#C5A059] flex items-center justify-center text-[#0A192F] font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight uppercase">
                KANYAKUMARI <span className="text-[#C5A059]">REAL ESTATE</span>
              </span>
            </Link>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Your premier local real estate advisory portal for Kanyakumari district. Connecting genuine buyers, verified sellers, and tenants with verified titles and zero upfront broker fees.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Facebook"
                className="w-7 h-7 rounded bg-[#112240] hover:bg-[#C5A059] hover:text-[#0A192F] text-slate-300 flex items-center justify-center transition-colors text-xs"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Instagram"
                className="w-7 h-7 rounded bg-[#112240] hover:bg-[#C5A059] hover:text-[#0A192F] text-slate-300 flex items-center justify-center transition-colors text-xs"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Twitter"
                className="w-7 h-7 rounded bg-[#112240] hover:bg-[#C5A059] hover:text-[#0A192F] text-slate-300 flex items-center justify-center transition-colors text-xs"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="YouTube"
                className="w-7 h-7 rounded bg-[#112240] hover:bg-[#C5A059] hover:text-[#0A192F] text-slate-300 flex items-center justify-center transition-colors text-xs"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="pt-2 text-xs text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>100% Verified Legal Documents</span>
            </div>
          </div>

          {/* Quick Links / Company */}
          <div className="space-y-2.5">
            <h3 className="text-white font-bold text-xs uppercase tracking-wider border-b border-slate-800 pb-1.5">
              Quick Links
            </h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link to="/" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  FAQ & Guides
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Properties Links */}
          <div className="space-y-2.5">
            <h3 className="text-white font-bold text-xs uppercase tracking-wider border-b border-slate-800 pb-1.5">
              Properties
            </h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link to="/buy" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  Properties for Sale
                </Link>
              </li>
              <li>
                <Link to="/rent" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  Properties for Rent
                </Link>
              </li>
              <li>
                <Link to="/properties" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  All Listings
                </Link>
              </li>
              <li>
                <Link to="/sell-property" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  List Your Property
                </Link>
              </li>
              <li>
                <Link to="/properties?type=house" className="text-slate-400 hover:text-[#C5A059] transition-colors">
                  Independent Houses
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Locations */}
          <div className="space-y-2.5">
            <h3 className="text-white font-bold text-xs uppercase tracking-wider border-b border-slate-800 pb-1.5">
              Locations
            </h3>
            <ul className="space-y-1.5 text-xs">
              {locations.slice(0, 5).map((loc) => (
                <li key={loc.id}>
                  <Link 
                    to={`/locations/${loc.slug}`}
                    className="text-slate-400 hover:text-[#C5A059] transition-colors flex items-center justify-between"
                  >
                    <span>{loc.name}</span>
                    <span className="text-slate-500 text-[11px]">({loc.propertiesCount})</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/locations" className="text-[#C5A059] hover:underline font-semibold text-[11px] inline-flex items-center gap-1 pt-1">
                  <span>All 8 Locations</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Micro Bottom Footer */}
        <div className="mt-8 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2">
          <div>© {currentYear} Kanyakumari Real Estate. Local expertise you can trust.</div>
          <div className="flex gap-4">
            <span>Phone: {business.phone}</span>
            <span>Email: {business.email}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
