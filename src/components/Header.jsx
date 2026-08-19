import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { 
  Menu, 
  X, 
  Building2, 
  PlusCircle, 
  Heart, 
  User, 
  Phone,
  MapPin
} from "lucide-react";
import { business } from "../config/business";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const updateFavs = () => {
      try {
        const saved = JSON.parse(localStorage.getItem("kre_favorites") || "[]");
        setFavoriteCount(Array.isArray(saved) ? saved.length : 0);
      } catch {
        setFavoriteCount(0);
      }
    };
    updateFavs();
    window.addEventListener("storage", updateFavs);
    window.addEventListener("favorites-updated", updateFavs);
    return () => {
      window.removeEventListener("storage", updateFavs);
      window.removeEventListener("favorites-updated", updateFavs);
    };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Buy", path: "/buy" },
    { name: "Rent", path: "/rent" },
    { name: "Properties", path: "/properties" },
    { name: "Locations", path: "/locations" },
    { name: "About", path: "/about" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-200 shadow-md">
      {/* Micro Info Ribbon */}
      <div className="bg-[#050e1b] text-slate-300 text-[11px] py-1 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300 font-medium">
              <MapPin className="w-3 h-3 text-[#C5A059]" />
              <span>Kanyakumari District, Tamil Nadu</span>
            </span>
            <span className="hidden sm:inline-block text-slate-700">|</span>
            <a 
              href={`tel:${business.phone}`} 
              className="hidden sm:inline-flex items-center gap-1 text-slate-300 hover:text-[#C5A059] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#C5A059]" />
              <span>Advisory Helpline: {business.phone}</span>
            </a>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <Link to="/faq" className="hover:text-[#C5A059] transition-colors">Help & FAQ</Link>
            <span className="text-slate-700">•</span>
            <Link to="/login" className="hover:text-[#C5A059] transition-colors flex items-center gap-1">
              <User className="w-3 h-3 text-[#C5A059]" />
              <span>Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation bar with 3px Gold Bottom Border */}
      <nav 
        className="bg-[#0A192F] text-white border-b-[3px] border-[#C5A059] px-4 sm:px-8 py-3"
        aria-label="Main Navigation"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <Link 
            to="/" 
            id="brand-logo-link"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-lg bg-[#C5A059] flex items-center justify-center text-[#0A192F] font-extrabold shadow group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white uppercase leading-none">
                KANYAKUMARI <span className="text-[#C5A059]">REAL ESTATE</span>
              </span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
                Verified Properties & Advisory
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-4 text-sm font-medium">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                id={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded transition-colors ${
                    isActive
                      ? "text-[#C5A059] bg-[#112240] font-bold"
                      : "text-white/85 hover:text-[#C5A059] hover:bg-[#112240]/60"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Header Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Favorites Icon */}
            <Link
              to="/properties?favorites=true"
              id="header-favorites-btn"
              aria-label="View Saved Properties"
              className="relative p-2 rounded text-slate-300 hover:text-white hover:bg-[#112240] transition-colors"
              title="Saved Properties"
            >
              <Heart className="w-5 h-5 text-[#C5A059]" />
              {favoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow">
                  {favoriteCount}
                </span>
              )}
            </Link>

            {/* List Your Property CTA Button */}
            <Link
              to="/sell-property"
              id="header-list-property-cta"
              className="px-4 py-2 bg-[#C5A059] hover:bg-[#b59049] text-[#0A192F] font-bold text-xs uppercase tracking-wider rounded shadow transition-all inline-flex items-center gap-1.5 transform active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List Your Property</span>
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              to="/properties?favorites=true"
              aria-label="Favorites"
              className="relative p-2 text-slate-300 hover:text-white"
            >
              <Heart className="w-5 h-5 text-[#C5A059]" />
              {favoriteCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-rose-600 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {favoriteCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded text-slate-300 hover:text-white hover:bg-[#112240] focus:outline-none"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#C5A059]" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-[#0A192F] px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
            <div className="space-y-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  id={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#C5A059] bg-[#112240] font-bold"
                        : "text-white/85 hover:text-[#C5A059] hover:bg-[#112240]/60"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-2.5">
              <div className="flex gap-2">
                <Link
                  to="/login"
                  id="mobile-login-link"
                  className="flex-1 text-center py-2 px-4 rounded bg-[#112240] text-slate-200 font-semibold text-xs hover:bg-slate-700"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  id="mobile-register-link"
                  className="flex-1 text-center py-2 px-4 rounded border border-slate-700 text-slate-200 font-semibold text-xs hover:bg-[#112240]"
                >
                  Register
                </Link>
              </div>

              <Link
                to="/sell-property"
                id="mobile-list-property-cta"
                className="w-full text-center py-2.5 px-4 rounded bg-[#C5A059] text-[#0A192F] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow"
              >
                <PlusCircle className="w-4 h-4" />
                <span>List Your Property</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
