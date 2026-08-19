import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export default function PropertyGallery({ images = [], title = "Property" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const imageList = images && images.length > 0
    ? images
    : ["https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop"];

  const handlePrev = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
  };

  // Generate dynamic alt tags for SEO and accessibility
  const getAltText = (index) => {
    const perspectives = [
      "Front exterior view of",
      "Living room and interior of",
      "Master bedroom layout of",
      "Balcony and surrounding view of"
    ];
    const prefix = perspectives[index % perspectives.length];
    return `${prefix} ${title} in Kanyakumari`;
  };

  return (
    <div className="space-y-3" aria-label="Property Image Gallery">
      {/* Main Large Image Display */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-slate-950 rounded-2xl overflow-hidden shadow-md group">
        <img
          src={imageList[activeIndex]}
          alt={getAltText(activeIndex)}
          className="w-full h-full object-cover select-none"
        />

        {/* Gradient Overlay for controls */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

        {/* Prev / Next Arrows */}
        {imageList.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              id="gallery-prev-btn"
              aria-label="Previous Image"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-sm transition-transform active:scale-90"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              id="gallery-next-btn"
              aria-label="Next Image"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-sm transition-transform active:scale-90"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Counter Badge & Fullscreen trigger */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-black/70 text-white text-xs font-semibold backdrop-blur-sm">
            {activeIndex + 1} / {imageList.length} Photos
          </span>
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            id="gallery-fullscreen-btn"
            aria-label="View Fullscreen Photo"
            className="p-1.5 rounded-lg bg-black/70 hover:bg-black/90 text-white backdrop-blur-sm transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Thumbnails Strip */}
      {imageList.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {imageList.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              id={`gallery-thumb-${idx}`}
              className={`relative flex-shrink-0 w-20 sm:w-24 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                activeIndex === idx
                  ? "border-amber-500 ring-2 ring-amber-500/30 scale-95"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={getAltText(idx)}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Modal View */}
      {isFullscreen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            type="button"
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close fullscreen gallery"
          >
            <X className="w-6 h-6" />
          </button>

          <div 
            className="max-w-5xl w-full max-h-[85vh] relative flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={imageList[activeIndex]}
              alt={getAltText(activeIndex)}
              className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl"
            />
            {imageList.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-2 p-3 rounded-full bg-black/70 text-white hover:bg-black"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-2 p-3 rounded-full bg-black/70 text-white hover:bg-black"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
          <p className="text-white/80 text-sm mt-3">
            {activeIndex + 1} of {imageList.length} — {getAltText(activeIndex)}
          </p>
        </div>
      )}
    </div>
  );
}
