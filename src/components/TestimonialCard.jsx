import React from "react";
import { Star, Quote, MapPin } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white rounded-lg p-5 border border-slate-300 shadow-sm hover:shadow transition-shadow flex flex-col justify-between relative">
      <Quote className="w-6 h-6 text-[#C5A059]/20 absolute top-4 right-4 pointer-events-none" />

      {/* Stars */}
      <div className="flex items-center gap-1 mb-3">
        {[...Array(testimonial.rating || 5)].map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-slate-700 text-xs italic leading-relaxed mb-4 flex-1">
        "{testimonial.review}"
      </p>

      {/* Author Details */}
      <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-9 h-9 rounded-full object-cover border border-[#C5A059]"
          loading="lazy"
        />
        <div>
          <h4 className="font-bold text-[#0A192F] text-xs leading-tight">
            {testimonial.name}
          </h4>
          <p className="text-[11px] text-[#C5A059] font-medium">{testimonial.role}</p>
          <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-0.5">
            <MapPin className="w-2.5 h-2.5 text-slate-400" />
            <span>{testimonial.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
