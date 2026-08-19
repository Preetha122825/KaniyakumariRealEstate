import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { 
  MapPin, 
  Bed, 
  Bath, 
  Maximize2, 
  Compass, 
  Car, 
  Calendar, 
  ShieldCheck, 
  Sparkles, 
  Phone, 
  MessageSquare, 
  Mail, 
  Heart, 
  Share2, 
  CheckCircle2, 
  Building2, 
  ArrowLeft,
  Send,
  AlertCircle
} from "lucide-react";

import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import PropertyGallery from "../components/PropertyGallery";
import PropertyCard from "../components/PropertyCard";
import CTA from "../components/CTA";

import { properties } from "../data/properties";
import { formatPrice, formatArea } from "../utils/slugify";
import { getPropertySchema } from "../utils/schema";
import { business } from "../config/business";

export default function PropertyDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const property = properties.find((p) => p.slug === slug);

  // Form states for enquiry
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  // Favorite toggle
  const [isFavorite, setIsFavorite] = useState(() => {
    try {
      const favs = JSON.parse(localStorage.getItem("kre_favorites") || "[]");
      return property ? favs.includes(property.id) : false;
    } catch {
      return false;
    }
  });

  const [copied, setCopied] = useState(false);

  if (!property) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <SEO
          title="Property Not Found"
          description="The requested property listing is not available or has been sold."
          noindex={true}
        />
        <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm space-y-4">
          <Building2 className="w-16 h-16 text-amber-500 mx-auto" />
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
            Property Not Found
          </h1>
          <p className="text-slate-600 text-sm max-w-md mx-auto">
            The property you are looking for might have been sold, rented out, or the link has changed.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <Link
              to="/properties"
              className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800"
            >
              Browse All Properties
            </Link>
            <Link
              to="/"
              className="px-6 py-2.5 bg-amber-500 text-slate-950 rounded-xl text-sm font-semibold hover:bg-amber-400"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Similar properties
  const similarProperties = properties
    .filter((p) => p.id !== property.id && (p.locationSlug === property.locationSlug || p.propertyType === property.propertyType))
    .slice(0, 3);

  const toggleFavorite = () => {
    try {
      const favs = JSON.parse(localStorage.getItem("kre_favorites") || "[]");
      let updated;
      if (favs.includes(property.id)) {
        updated = favs.filter((id) => id !== property.id);
        setIsFavorite(false);
      } else {
        updated = [...favs, property.id];
        setIsFavorite(true);
      }
      localStorage.setItem("kre_favorites", JSON.stringify(updated));
      window.dispatchEvent(new Event("favorites-updated"));
    } catch (err) {
      console.error(err);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out ${property.title} in ${property.location} on Kanyakumari Real Estate`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError("Please provide your name and contact phone number.");
      return;
    }
    setFormError("");
    setIsSubmitted(true);
  };

  const pageTitle = `${property.title} for ${property.purpose === "sale" ? "Sale" : "Rent"} in ${property.location}`;
  const pageDescription = `${property.title} in ${property.location}, Kanyakumari District. Features ${property.area} sq.ft${property.bedrooms ? `, ${property.bedrooms} bedrooms, ${property.bathrooms} bathrooms` : ''}. Price: ${formatPrice(property.price, property.purpose)}. Verified listing.`;

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        path={`/properties/${property.slug}`}
        image={property.images && property.images.length > 0 ? property.images[0] : undefined}
        jsonLd={getPropertySchema(property)}
      />

      {/* Top Breadcrumbs Strip */}
      <div className="bg-slate-100/70 border-b border-slate-200/80 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Properties", path: "/properties" },
              { label: property.location, path: `/locations/${property.locationSlug}` },
              { label: property.shortTitle || property.title }
            ]}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title & Header Actions Bar */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6 pb-6 border-b border-slate-200">
          <div className="space-y-2 max-w-3xl">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2.5 py-1 rounded-md text-xs font-bold text-white ${
                property.purpose === "sale" ? "bg-blue-600" : "bg-emerald-600"
              }`}>
                {property.purpose === "sale" ? "For Sale" : "For Rent"}
              </span>
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900 text-amber-400 capitalize">
                {property.propertyType}
              </span>
              {property.featured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500 text-slate-950">
                  <Sparkles className="w-3 h-3" />
                  Featured
                </span>
              )}
              {property.verified && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Title Verified
                </span>
              )}
            </div>

            {/* Semantic H1 heading */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 leading-tight">
              {property.title} for {property.purpose === "sale" ? "Sale" : "Rent"} in {property.location}
            </h1>

            {/* Location Subline */}
            <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
              <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>
                {property.locality ? `${property.locality}, ` : ""}{property.location}, Kanyakumari District, Tamil Nadu
              </span>
            </div>
          </div>

          {/* Right Price & Actions */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3">
            <div className="text-left lg:text-right">
              <span className="text-xs text-slate-500 font-medium block">Asking Price</span>
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-sans tracking-tight">
                {formatPrice(property.price, property.purpose)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Favorite Button */}
              <button
                type="button"
                onClick={toggleFavorite}
                id="property-details-fav-btn"
                className={`p-2.5 rounded-xl border transition-colors flex items-center gap-1.5 text-xs font-semibold ${
                  isFavorite 
                    ? "bg-rose-50 border-rose-200 text-rose-600" 
                    : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? "fill-rose-500 text-rose-500" : ""}`} />
                <span>{isFavorite ? "Saved" : "Save"}</span>
              </button>

              {/* Share Button */}
              <button
                type="button"
                onClick={handleShare}
                id="property-details-share-btn"
                className="p-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors flex items-center gap-1.5 text-xs font-semibold"
              >
                <Share2 className="w-4 h-4" />
                <span>{copied ? "Copied!" : "Share"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Gallery & Details (Left) + Contact Sticky Box (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left 2 Columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* 1. Property Image Gallery */}
            <PropertyGallery images={property.images} title={property.title} />

            {/* 2. Property Overview Section */}
            <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4" aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="text-lg sm:text-xl font-bold font-serif text-slate-900 pb-2 border-b border-slate-100">
                Property Overview
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                    <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
                    Built-up Area
                  </span>
                  <span className="font-bold text-slate-900">{formatArea(property.area)}</span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                    <Bed className="w-3.5 h-3.5 text-amber-600" />
                    Bedrooms
                  </span>
                  <span className="font-bold text-slate-900">
                    {property.bedrooms > 0 ? `${property.bedrooms} BHK` : "N/A"}
                  </span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                    <Bath className="w-3.5 h-3.5 text-amber-600" />
                    Bathrooms
                  </span>
                  <span className="font-bold text-slate-900">
                    {property.bathrooms > 0 ? `${property.bathrooms} Baths` : "N/A"}
                  </span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                    <Compass className="w-3.5 h-3.5 text-amber-600" />
                    Facing
                  </span>
                  <span className="font-bold text-slate-900">{property.facing || "East"}</span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                    <Car className="w-3.5 h-3.5 text-amber-600" />
                    Parking
                  </span>
                  <span className="font-bold text-slate-900">{property.parking || "Available"}</span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                    <Building2 className="w-3.5 h-3.5 text-amber-600" />
                    Furnishing
                  </span>
                  <span className="font-bold text-slate-900">{property.furnishing || "Semi-Furnished"}</span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    Year Built
                  </span>
                  <span className="font-bold text-slate-900">{property.yearBuilt || 2023}</span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Status
                  </span>
                  <span className="font-bold text-emerald-700 capitalize">{property.status || "Available"}</span>
                </div>
              </div>
            </section>

            {/* 3. Description Section */}
            <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3" aria-labelledby="desc-heading">
              <h2 id="desc-heading" className="text-lg sm:text-xl font-bold font-serif text-slate-900 pb-2 border-b border-slate-100">
                Description
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </section>

            {/* 4. Amenities Section */}
            <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4" aria-labelledby="amenities-heading">
              <h2 id="amenities-heading" className="text-lg sm:text-xl font-bold font-serif text-slate-900 pb-2 border-b border-slate-100">
                Amenities & Features
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.amenities && property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-slate-800">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Location & Map Placeholder */}
            <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4" aria-labelledby="location-heading">
              <h2 id="location-heading" className="text-lg sm:text-xl font-bold font-serif text-slate-900 pb-2 border-b border-slate-100">
                Location & Vicinity
              </h2>

              <div className="relative aspect-[16/9] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center text-center p-6">
                {/* Visual Map Layout Graphic */}
                <div className="space-y-3 max-w-sm">
                  <div className="w-12 h-12 bg-amber-500 text-slate-950 rounded-2xl flex items-center justify-center mx-auto shadow-lg animate-bounce">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-base">{property.locality ? `${property.locality}, ` : ""}{property.location}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Kanyakumari District, Tamil Nadu</p>
                  </div>
                  <p className="text-xs text-slate-600 bg-white/90 p-2.5 rounded-xl border border-slate-200 shadow-sm">
                    Pinpointed in prime residential zone with broad access roads, power supply, and potable water network.
                  </p>
                </div>
              </div>
            </section>

          </div>

          {/* Right Column: Contact Agent Card & Enquiry Form */}
          <div className="space-y-6">
            <aside className="sticky top-24 space-y-6">
              
              {/* Agent Profile Box */}
              <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl space-y-5">
                <h2 className="text-base font-bold font-serif text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                  <Building2 className="w-4 h-4 text-amber-400" />
                  <span>Contact Property Advisor</span>
                </h2>

                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-bold flex items-center justify-center text-lg flex-shrink-0">
                    {property.agent?.name?.charAt(0) || "S"}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">
                      {property.agent?.name || "Senthil Nathan"}
                    </h3>
                    <p className="text-xs text-amber-400">
                      {property.agent?.role || "Senior Property Advisor"}
                    </p>
                    <span className="text-[11px] text-slate-400">KRE Verified Partner</span>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${property.agent?.phone || business.phone}`}
                    id="agent-call-btn"
                    className="py-3 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold transition-colors flex items-center justify-center gap-2 border border-slate-700"
                  >
                    <Phone className="w-4 h-4 text-amber-400" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={`https://wa.me/${property.agent?.whatsapp ? property.agent.whatsapp.replace('+', '') : business.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(`Hi, I am interested in property: ${property.title} (Ref: KRE-${property.id})`)}`}
                    target="_blank"
                    rel="noreferrer"
                    id="agent-whatsapp-btn"
                    className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {/* Quick Enquiry Form */}
                <div className="pt-4 border-t border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                    Send Instant Enquiry
                  </h4>

                  {isSubmitted ? (
                    <div className="bg-emerald-950/80 border border-emerald-800 text-emerald-200 p-4 rounded-xl text-center space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                      <p className="font-bold text-sm">Enquiry Sent Successfully!</p>
                      <p className="text-xs text-emerald-300">
                        Our advisor will get in touch with you at {formData.phone} shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleEnquirySubmit} className="space-y-3">
                      {formError && (
                        <div className="bg-rose-950/80 border border-rose-800 text-rose-200 p-2.5 rounded-lg text-xs flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{formError}</span>
                        </div>
                      )}

                      <div>
                        <label htmlFor="enquiry-name" className="sr-only">Full Name</label>
                        <input
                          type="text"
                          id="enquiry-name"
                          placeholder="Your Full Name *"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>

                      <div>
                        <label htmlFor="enquiry-phone" className="sr-only">Phone Number</label>
                        <input
                          type="tel"
                          id="enquiry-phone"
                          placeholder="Phone / WhatsApp Number *"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>

                      <div>
                        <label htmlFor="enquiry-email" className="sr-only">Email Address</label>
                        <input
                          type="email"
                          id="enquiry-email"
                          placeholder="Email Address (Optional)"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>

                      <div>
                        <label htmlFor="enquiry-msg" className="sr-only">Your Message</label>
                        <textarea
                          id="enquiry-msg"
                          rows="2"
                          placeholder="I would like to schedule a site visit or know more details..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:ring-1 focus:ring-amber-500 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        id="enquiry-submit-btn"
                        className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Enquiry</span>
                      </button>
                    </form>
                  )}
                </div>

                <div className="text-[11px] text-slate-400 text-center border-t border-slate-800 pt-3">
                  🔒 Zero spam guarantee. Your details are safe with us.
                </div>
              </div>

            </aside>
          </div>

        </div>

        {/* 6. Similar Properties Section */}
        {similarProperties.length > 0 && (
          <section className="mt-16 pt-12 border-t border-slate-200" aria-labelledby="similar-heading">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 id="similar-heading" className="text-2xl font-bold font-serif text-slate-900">
                  Similar Properties
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm mt-1">
                  More properties available in {property.location} and nearby areas.
                </p>
              </div>
              <Link
                to={`/properties?location=${property.locationSlug}`}
                className="text-amber-700 hover:text-amber-800 font-bold text-xs sm:text-sm"
              >
                View all in {property.location} →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </section>
        )}

      </div>

      <CTA />
    </>
  );
}
