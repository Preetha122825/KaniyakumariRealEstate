import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { getFAQSchema } from "../utils/schema";

export default function FAQ({ items = [], title = "Frequently Asked Questions", subtitle = "Find clear answers to common questions about buying, renting, and selling property in Kanyakumari." }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-10 bg-white border-b border-slate-300" aria-labelledby="faq-heading">
      {/* Dynamic JSON-LD Schema for FAQs */}
      {items.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify(getFAQSchema(items))}
        </script>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {title && (
          <div className="text-center mb-8">
            <h2 id="faq-heading" className="text-xl sm:text-2xl font-bold text-[#0A192F]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-slate-500 text-xs max-w-xl mx-auto mt-1">
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="space-y-2.5">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.id || index}
                className={`rounded-lg border transition-all ${
                  isOpen 
                    ? "bg-slate-50 border-[#C5A059] shadow-sm" 
                    : "bg-white border-slate-300 hover:border-slate-400"
                }`}
              >
                <button
                  type="button"
                  id={`faq-btn-${item.id || index}`}
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-3.5 px-4 text-left flex items-center justify-between gap-4 font-bold text-[#0A192F] text-xs sm:text-sm focus:outline-none"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id || index}`}
                >
                  <span className="flex-1">{item.question}</span>
                  <div className={`w-6 h-6 rounded flex items-center justify-center flex-shrink-0 transition-transform ${
                    isOpen ? "bg-[#0A192F] text-[#C5A059] rotate-180" : "bg-slate-100 text-slate-600"
                  }`}>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${item.id || index}`}
                    className="px-4 pb-4 text-slate-600 text-xs leading-relaxed border-t border-slate-200/80 pt-2.5"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
