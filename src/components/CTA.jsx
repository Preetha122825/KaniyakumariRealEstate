import React from "react";
import { Link } from "react-router-dom";
import { PhoneCall, ArrowRight, ShieldCheck, CheckCircle } from "lucide-react";
import { business } from "../config/business";

export default function CTA({
  title = "Ready to Buy, Rent, or Sell Property in Kanyakumari?",
  subtitle = "Our district property advisors provide verified site inspections, accurate legal vetting, and zero-hassle seller matchmaking.",
  primaryBtnText = "Browse Properties",
  primaryBtnLink = "/properties",
  secondaryBtnText = "Contact Advisor",
  secondaryBtnLink = "/contact"
}) {
  return (
    <section className="bg-[#0A192F] text-white py-10 px-4 sm:px-8 border-y-2 border-[#C5A059]/40">
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#112240] border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Local Kanyakumari Property Experts</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
          {title}
        </h2>

        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
          {subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to={primaryBtnLink}
            id="cta-primary-btn"
            className="px-5 py-2.5 bg-[#C5A059] hover:bg-[#b59049] text-[#0A192F] font-bold text-xs uppercase tracking-wider rounded shadow transition-all inline-flex items-center gap-2"
          >
            <span>{primaryBtnText}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to={secondaryBtnLink}
            id="cta-secondary-btn"
            className="px-5 py-2.5 bg-[#112240] hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider rounded border border-slate-700 transition-all inline-flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-[#C5A059]" />
            <span>{secondaryBtnText}</span>
          </Link>
        </div>

        <div className="pt-5 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-400">
          <div className="flex items-center justify-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Zero Brokerage on Direct Owner Properties</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>DTCP & Encumbrance Verified</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Home Loan Assistance</span>
          </div>
        </div>
      </div>
    </section>
  );
}
