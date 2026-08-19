import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  MessageSquare,
  Building2,
  ShieldCheck
} from "lucide-react";

import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import { business } from "../config/business";
import { getContactPageSchema } from "../utils/schema";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "Buying a Property",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Please enter your name";
    if (!formData.phone.trim()) {
      errs.phone = "Please enter your phone number";
    } else if (!/^[0-9+ -]{8,15}$/.test(formData.phone.trim())) {
      errs.phone = "Please enter a valid phone number";
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = "Please write a brief message (min 10 characters)";
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Contact Us | Kanyakumari Real Estate"
        description="Get in touch with Kanyakumari Real Estate advisory desk. Contact us by Phone, WhatsApp, or Visit our Nagercoil office for property inquiries and site visits."
        path="/contact"
        jsonLd={getContactPageSchema()}
      />

      <div className="bg-slate-100/70 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact Us", path: "/contact" }]} />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 mt-2">
            Contact Kanyakumari Real Estate
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Have questions about a property or want to schedule a visit? Our local advisors are here to help.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left: Contact Info Box */}
          <div className="space-y-6">
            <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl space-y-6">
              <h2 className="text-xl font-bold font-serif text-white pb-3 border-b border-slate-800">
                Get in Touch
              </h2>

              <div className="space-y-5 text-sm">
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Direct Advisory Phone</span>
                    <a href={`tel:${business.phone}`} className="font-bold text-white hover:text-amber-400 text-base">
                      {business.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">WhatsApp Assistance</span>
                    <a
                      href={`https://wa.me/${business.whatsappNumber.replace('+', '')}?text=${encodeURIComponent("Hello Kanyakumari Real Estate, I have an inquiry.")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-white hover:text-emerald-400 text-base"
                    >
                      {business.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Email Inquiries</span>
                    <a href={`mailto:${business.email}`} className="font-bold text-white hover:text-blue-400 break-all">
                      {business.email}
                    </a>
                  </div>
                </div>

                {/* Office Location */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">District Office</span>
                    <p className="text-slate-200 text-xs leading-relaxed font-medium">
                      {business.address.streetAddress}, {business.address.addressLocality}, Kanyakumari District, {business.address.addressRegion} - {business.address.postalCode}
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">Office Hours</span>
                    <p className="text-slate-200 text-xs">
                      {business.openingHours} (Sunday by Appointment)
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified Local Real Estate Consultancy</span>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6">
              <div>
                <h2 className="text-2xl font-bold font-serif text-slate-900">
                  Send Us a Message
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm mt-1">
                  Fill out the form below and one of our local area specialists will get back to you within 2 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3 animate-fadeIn">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 font-serif">Message Sent Successfully!</h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto">
                    Thank you, <strong>{formData.name}</strong>. We have received your inquiry regarding <em>{formData.subject}</em>. Our team will contact you at <strong>{formData.phone}</strong> promptly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: "", phone: "", email: "", subject: "Buying a Property", message: "" });
                    }}
                    className="mt-4 px-6 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        placeholder="e.g. Mariappan K"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                          errors.name ? "border-rose-400 ring-1 ring-rose-400 bg-rose-50/50" : "border-slate-300"
                        }`}
                      />
                      {errors.name && <p className="text-[11px] text-rose-600 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        placeholder="e.g. +91 94431 00000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                          errors.phone ? "border-rose-400 ring-1 ring-rose-400 bg-rose-50/50" : "border-slate-300"
                        }`}
                      />
                      {errors.phone && <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        placeholder="e.g. yourname@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                          errors.email ? "border-rose-400 ring-1 ring-rose-400" : "border-slate-300"
                        }`}
                      />
                      {errors.email && <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold cursor-pointer"
                      >
                        <option value="Buying a Property">Looking to Buy Property</option>
                        <option value="Renting a Property">Looking for Rental Home</option>
                        <option value="Selling / Listing Property">Want to Sell / List Property</option>
                        <option value="Legal & Title Verification">Legal & Title Verification Inquiry</option>
                        <option value="General Inquiry">General Question</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Your Message / Specific Requirements *
                    </label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      placeholder="Please specify your preferred location, budget, property type, or questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm ${
                        errors.message ? "border-rose-400 ring-1 ring-rose-400 bg-rose-50/50" : "border-slate-300"
                      }`}
                    />
                    {errors.message && <p className="text-[11px] text-rose-600 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm rounded-xl shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
