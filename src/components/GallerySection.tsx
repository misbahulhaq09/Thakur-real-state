/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { WebsiteConfig } from '../defaultConfig';

interface GallerySectionProps {
  config: WebsiteConfig;
}

export default function GallerySection({ config }: GallerySectionProps) {
  const [filter, setFilter] = useState<string>('All');
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const categories = ['All', 'Residential', 'Commercial', 'Agricultural', 'Industrial', 'Office Visits', 'Site Visits'];

  const items = config.galleryItems || [];

  const filteredItems = filter === 'All' 
    ? items 
    : items.filter(item => item.category === filter);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    const prevIndex = activeImageIndex === 0 ? items.length - 1 : activeImageIndex - 1;
    setActiveImageIndex(prevIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    const nextIndex = activeImageIndex === items.length - 1 ? 0 : activeImageIndex + 1;
    setActiveImageIndex(nextIndex);
  };

  return (
    <section id="gallery" className="py-24 bg-[#071325] relative">
      {/* Background ambient lighting */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
            PORTFOLIO REVELATION
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-white mb-4">
            Exclusive Property Gallery
          </h2>
          <div className="w-20 h-[3px] bg-[#D4AF37] mx-auto mb-6" />
          <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
            A curated visual compilation of high-end construction site developments, commercial facades, office alignments, and completed local registries supervised in Raipur.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-xl transition-all duration-300 ${
                filter === cat
                  ? 'bg-[#D4AF37] text-[#0B1F3A] shadow-md shadow-[#D4AF37]/15'
                  : 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              // Get actual index in items to map prev/next correctly
              const actualIndex = items.findIndex(g => g.id === item.id);
              
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => setActiveImageIndex(actualIndex)}
                  className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#D4AF37]/50 shadow-lg transition-all"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#0B1F3A]/80 flex flex-col items-center justify-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-3 bg-gradient-to-b from-amber-500/25 to-transparent border border-[#D4AF37]/40 rounded-full mb-3 text-[#D4AF37] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <Eye className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase mb-1">
                      {item.category}
                    </span>
                    <h4 className="text-white font-bold text-sm leading-tight px-2">
                      {item.title}
                    </h4>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* LUXURY LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            id="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImageIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          >
            {/* Close button */}
            <button
              onClick={() => setActiveImageIndex(null)}
              className="absolute top-5 right-5 p-3 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left navigation */}
            <button
              onClick={handlePrev}
              className="absolute left-4 p-3 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-all hidden sm:block"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Visual Box */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[80vh] flex flex-col items-center relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B1F3A]/90 p-2 sm:p-4 shadow-2xl"
            >
              <img
                src={items[activeImageIndex].image}
                alt={items[activeImageIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70vh] object-contain rounded-xl"
              />
              
              <div className="mt-4 text-center">
                <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] uppercase">
                  {items[activeImageIndex].category}
                </span>
                <h3 className="text-white font-bold text-base sm:text-lg mt-0.5">
                  {items[activeImageIndex].title}
                </h3>
              </div>
            </motion.div>

            {/* Right navigation */}
            <button
              onClick={handleNext}
              className="absolute right-4 p-3 rounded-full bg-white/5 border border-white/10 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-all hidden sm:block"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            {/* Direct Swipe Controls for mobile screens */}
            <div className="absolute bottom-4 flex items-center justify-center space-x-6 sm:hidden w-full">
              <button
                onClick={handlePrev}
                className="p-2 bg-slate-800 border border-slate-700/60 rounded-xl text-white font-bold text-xs"
              >
                ◀ Prev
              </button>
              <span className="text-slate-400 font-mono text-xs">
                {activeImageIndex + 1} / {items.length}
              </span>
              <button
                onClick={handleNext}
                className="p-2 bg-slate-800 border border-slate-700/60 rounded-xl text-white font-bold text-xs"
              >
                Next ▶
              </button>
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
