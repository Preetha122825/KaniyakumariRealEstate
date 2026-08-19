import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Building2, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Sparkles, 
  Phone, 
  IndianRupee, 
  MapPin, 
  Home, 
  Check, 
  X,
  FileText
} from "lucide-react";

import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import CTA from "../components/CTA";

import { locations } from "../data/locations";
import { categories } from "../data/categories";

export default function SellProperty() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    propertyTitle: "",
    purpose: "sale",
    propertyType: "house",
    location: "nagercoil",
    address: "",
    price: "",
    area: "",
    bedrooms: "3",
    bathrooms: "2",
    facing: "East",
    description: "",
    amenities: ["Parking", "Water Supply", "Electricity", "Road Access"]
  });

  const [selectedImages, setSelectedImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const amenityOptions = [
    "Covered Parking",
    "24/7 Water Supply",
    "Municipal Drinking Water",
    "EB 3-Phase Power",
    "DTCP Approved",
    "Modular Kitchen",
    "Private Terrace",
    "CCTV Security",
    "Tar Road Access",
    "Compound Wall"
  ];

  const handleAmenityToggle = (amenity) => {
    setFormData((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists 
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity]
      };
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const fileNames = files.map(f => f.name);
      setSelectedImages((prev) => [...prev, ...fileNames].slice(0, 6));
    }
  };

  const removeImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Full name is required";
    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required";
    } else if (!/^[0-9+ -]{8,15}$/.test(formData.phone.trim())) {
      errs.phone = "Please enter a valid phone number";
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    }
    if (!formData.propertyTitle.trim()) errs.propertyTitle = "Property title / headline is required";
    if (!formData.address.trim()) errs.address = "Locality / Street address is required";
    if (!formData.price || Number(formData.price) <= 0) errs.price = "Valid expected price is required";
    if (!formData.area || Number(formData.area) <= 0) errs.area = "Valid area in sq.ft is required";
    if (!formData.description.trim() || formData.description.trim().length < 20) {
      errs.description = "Please provide a brief description (min 20 characters)";
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      window.scrollTo({ top: 300, behavior: "smooth" });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 150, behavior: "smooth" });
    }, 600);
  };

  const resetForm = () => {
    setIsSuccess(false);
    setSelectedImages([]);
    setFormData({
      name: "",
      phone: "",
      email: "",
      propertyTitle: "",
      purpose: "sale",
      propertyType: "house",
      location: "nagercoil",
      address: "",
      price: "",
      area: "",
      bedrooms: "3",
      bathrooms: "2",
      facing: "East",
      description: "",
      amenities: ["Parking", "Water Supply", "Electricity", "Road Access"]
    });
  };

  return (
    <>
      <SEO
        title="Sell Your Property in Kanyakumari"
        description="List your house, plot, apartment, or commercial land with Kanyakumari Real Estate. Reach genuine local, NRI, and out-of-state buyers with zero upfront listing fee."
        path="/sell-property"
      />

      <div className="bg-slate-100/70 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Sell / List Property", path: "/sell-property" }]} />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 mt-2">
            List Your Property in Kanyakumari
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Connect directly with verified buyers and tenants across Kanyakumari district and beyond.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {isSuccess ? (
          /* Success Screen */
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-200 shadow-xl text-center space-y-6 animate-fadeIn">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
                Property Submitted Successfully!
              </h2>
              <p className="text-slate-600 text-sm max-w-lg mx-auto leading-relaxed">
                Thank you, <strong>{formData.name}</strong>. Your listing details for "<strong>{formData.propertyTitle}</strong>" have been received by our Kanyakumari verification team.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 max-w-md mx-auto text-left text-xs space-y-2 text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Contact Number:</span>
                <span className="font-semibold">{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Location:</span>
                <span className="font-semibold capitalize">{formData.location}, Kanyakumari</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Expected Price:</span>
                <span className="font-semibold">₹{Number(formData.price).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Listing Status:</span>
                <span className="text-amber-700 font-bold">Under Review by Advisory Team</span>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              Our local representative will call you within 24 business hours to verify title documents and schedule a photo verification visit.
            </p>

            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-colors"
              >
                List Another Property
              </button>
              <Link
                to="/properties"
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-colors"
              >
                Browse All Properties
              </Link>
            </div>
          </div>
        ) : (
          /* Main Listing Form */
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-8">
            
            {/* Owner Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldCheck className="w-5 h-5 text-amber-600" />
                <h2 className="text-lg font-bold font-serif text-slate-900">
                  1. Contact Information
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="owner-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="owner-name"
                    placeholder="e.g. S. Arulappan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                      errors.name ? "border-rose-400 ring-1 ring-rose-400 bg-rose-50/50" : "border-slate-300"
                    }`}
                  />
                  {errors.name && <p className="text-[11px] text-rose-600 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="owner-phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    id="owner-phone"
                    placeholder="e.g. +91 94431 00000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                      errors.phone ? "border-rose-400 ring-1 ring-rose-400 bg-rose-50/50" : "border-slate-300"
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="owner-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    id="owner-email"
                    placeholder="e.g. yourname@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                      errors.email ? "border-rose-400 ring-1 ring-rose-400" : "border-slate-300"
                    }`}
                  />
                  {errors.email && <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Property Basic Specs */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Home className="w-5 h-5 text-amber-600" />
                <h2 className="text-lg font-bold font-serif text-slate-900">
                  2. Property Specifications
                </h2>
              </div>

              <div>
                <label htmlFor="prop-title" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Property Title / Headline *
                </label>
                <input
                  type="text"
                  id="prop-title"
                  placeholder="e.g. 3 BHK Independent House with Garden near Vadasery"
                  value={formData.propertyTitle}
                  onChange={(e) => setFormData({ ...formData, propertyTitle: e.target.value })}
                  className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                    errors.propertyTitle ? "border-rose-400 ring-1 ring-rose-400 bg-rose-50/50" : "border-slate-300"
                  }`}
                />
                {errors.propertyTitle && <p className="text-[11px] text-rose-600 mt-1">{errors.propertyTitle}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="prop-purpose" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Purpose *
                  </label>
                  <select
                    id="prop-purpose"
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold cursor-pointer"
                  >
                    <option value="sale">For Sale (Outright Purchase)</option>
                    <option value="rent">For Rent / Lease</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="prop-type" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Property Type *
                  </label>
                  <select
                    id="prop-type"
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.type}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="prop-location" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Location in Kanyakumari *
                  </label>
                  <select
                    id="prop-location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold cursor-pointer"
                  >
                    {locations.map((l) => (
                      <option key={l.id} value={l.slug}>{l.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="prop-price" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Expected Price (₹) *
                  </label>
                  <input
                    type="number"
                    id="prop-price"
                    placeholder="e.g. 4500000"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                      errors.price ? "border-rose-400 ring-1 ring-rose-400" : "border-slate-300"
                    }`}
                  />
                  {errors.price && <p className="text-[11px] text-rose-600 mt-1">{errors.price}</p>}
                </div>

                <div>
                  <label htmlFor="prop-area" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Built-up / Plot Area (sq.ft) *
                  </label>
                  <input
                    type="number"
                    id="prop-area"
                    placeholder="e.g. 1800"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                      errors.area ? "border-rose-400 ring-1 ring-rose-400" : "border-slate-300"
                    }`}
                  />
                  {errors.area && <p className="text-[11px] text-rose-600 mt-1">{errors.area}</p>}
                </div>

                <div>
                  <label htmlFor="prop-facing" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Facing Direction
                  </label>
                  <select
                    id="prop-facing"
                    value={formData.facing}
                    onChange={(e) => setFormData({ ...formData, facing: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                  >
                    <option value="East">East</option>
                    <option value="North">North</option>
                    <option value="South">South</option>
                    <option value="West">West</option>
                    <option value="North-East">North-East</option>
                    <option value="South-East">South-East</option>
                  </select>
                </div>
              </div>

              {formData.propertyType !== "plot" && formData.propertyType !== "land" && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="prop-beds" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Bedrooms
                    </label>
                    <select
                      id="prop-beds"
                      value={formData.bedrooms}
                      onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                    >
                      <option value="1">1 BHK</option>
                      <option value="2">2 BHK</option>
                      <option value="3">3 BHK</option>
                      <option value="4">4 BHK</option>
                      <option value="5">5+ BHK</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="prop-baths" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Bathrooms
                    </label>
                    <select
                      id="prop-baths"
                      value={formData.bathrooms}
                      onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                    >
                      <option value="1">1 Bathroom</option>
                      <option value="2">2 Bathrooms</option>
                      <option value="3">3 Bathrooms</option>
                      <option value="4">4+ Bathrooms</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="prop-address" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Locality / Landmark Address *
                </label>
                <input
                  type="text"
                  id="prop-address"
                  placeholder="e.g. Near St. Joseph School, Main Road, Vadasery"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                    errors.address ? "border-rose-400 ring-1 ring-rose-400 bg-rose-50/50" : "border-slate-300"
                  }`}
                />
                {errors.address && <p className="text-[11px] text-rose-600 mt-1">{errors.address}</p>}
              </div>

              <div>
                <label htmlFor="prop-desc" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Detailed Description *
                </label>
                <textarea
                  id="prop-desc"
                  rows="3"
                  placeholder="Highlight key construction quality, nearby access roads, groundwater availability, and nearby schools/bus stands..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                    errors.description ? "border-rose-400 ring-1 ring-rose-400 bg-rose-50/50" : "border-slate-300"
                  }`}
                />
                {errors.description && <p className="text-[11px] text-rose-600 mt-1">{errors.description}</p>}
              </div>
            </div>

            {/* Amenities Selection */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Select Amenities & Highlights
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {amenityOptions.map((am) => {
                  const isChecked = formData.amenities.includes(am);
                  return (
                    <button
                      key={am}
                      type="button"
                      onClick={() => handleAmenityToggle(am)}
                      className={`p-2.5 rounded-xl text-xs font-semibold text-left flex items-center justify-between border transition-all ${
                        isChecked 
                          ? "bg-amber-50 border-amber-300 text-amber-900" 
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      <span>{am}</span>
                      {isChecked && <Check className="w-3.5 h-3.5 text-amber-700" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Property Photos Upload Section */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Property Photos (Upload or Select)
              </label>

              <div className="border-2 border-dashed border-slate-300 hover:border-amber-500 rounded-2xl p-6 text-center bg-slate-50/50 transition-colors">
                <Upload className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                <p className="text-xs sm:text-sm font-semibold text-slate-800">
                  Click to select photos or drag and drop
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  PNG, JPG, or WebP up to 10MB each (max 6 images)
                </p>

                <input
                  type="file"
                  id="prop-images-input"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="mt-3 block mx-auto text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-900 file:text-white hover:file:bg-slate-800 cursor-pointer"
                />
              </div>

              {/* Selected Images List */}
              {selectedImages.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {selectedImages.map((imgName, idx) => (
                    <span 
                      key={idx} 
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-800"
                    >
                      <FileText className="w-3.5 h-3.5 text-slate-500" />
                      <span className="truncate max-w-[150px]">{imgName}</span>
                      <button 
                        type="button" 
                        onClick={() => removeImage(idx)}
                        className="text-slate-400 hover:text-rose-600 ml-1"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                🔒 Free listing. No advance broker charge.
              </span>

              <button
                type="submit"
                id="submit-property-btn"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
              >
                {isSubmitting ? "Submitting Details..." : "Submit Property for Verification"}
              </button>
            </div>

          </form>
        )}

      </div>

      <CTA />
    </>
  );
}
