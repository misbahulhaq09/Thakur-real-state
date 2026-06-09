/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Maximize, BedDouble, Bath, ArrowUpRight, MessageSquare } from 'lucide-react';
import { Property, PropertyType } from '../types';
import { BUSINESS_INFO } from '../data';

interface PropertyCardProps {
  key?: string;
  property: Property;
  onInquireClick: (property: Property) => void;
}

export default function PropertyCard({ property, onInquireClick }: PropertyCardProps) {
  // Build direct WhatsApp prefilled text for this specific property
  const makeWhatsAppUrlForProperty = (prop: Property) => {
    const text = `Hello Best Property Deals, I am interested in your property listing: "${prop.name}" in ${prop.location}. Please share pricing details and arrange a site-visit.`;
    return `https://wa.me/917599999317?text=${encodeURIComponent(text)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col h-full rounded-3xl bg-gradient-to-b from-[#0b1f3a]/75 to-[#071325]/90 border border-white/10 hover:border-[#D4AF37]/50 overflow-hidden backdrop-blur-xl shadow-2xl hover:shadow-[0_20px_45px_rgba(212,175,55,0.08)] transition-all duration-300"
    >
      {/* Property Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={property.image}
          alt={property.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
        />
        {/* Shimmer / Scanline effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-transparent to-transparent opacity-60 pointer-events-none" />

        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="px-3 py-1 text-[10px] font-bold tracking-widest uppercase bg-[#0B1F3A]/90 hover:bg-[#D4AF37] hover:text-[#0B1F3A] text-white border border-[#D4AF37]/30 rounded-full transition-colors">
            {property.type}
          </span>
          {property.featured && (
            <span className="px-3 py-1 text-[10px] font-bold tracking-widest uppercase bg-[#D4AF37] text-[#0B1F3A] rounded-full shadow-lg shadow-[#D4AF37]/20">
              💎 EXCLUSIVE
            </span>
          )}
        </div>

        {/* Location Overlay Pin (Mobile friendly) */}
        <div className="absolute bottom-3 left-4 flex items-center space-x-1.5 text-slate-300 text-xs font-medium">
          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" strokeWidth={2} />
          <span className="line-clamp-1 filter drop-shadow-md text-white font-sans">{property.location}</span>
        </div>
      </div>

      {/* Property Details */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1 leading-snug">
              {property.name}
            </h3>
            <span className="text-lg font-bold text-[#D4AF37] shrink-0 font-mono pl-2">
              {property.price}
            </span>
          </div>

          <p className="text-gray-300 text-xs sm:text-sm line-clamp-3 mb-5 leading-relaxed">
            {property.description}
          </p>

          {/* Specs / Features Grid */}
          <div className="grid grid-cols-3 gap-2.5 mb-5 border-t border-white/5 pt-4">
            <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-white/5 border border-white/5">
              <Maximize className="w-4 h-4 text-[#D4AF37] mb-1" />
              <span className="text-[10px] text-gray-400 uppercase font-mono">Area</span>
              <span className="text-xs font-semibold text-white truncate max-w-full font-mono">{property.area}</span>
            </div>
            
            {property.beds ? (
              <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-white/5 border border-white/5">
                <BedDouble className="w-4 h-4 text-[#D4AF37] mb-1" />
                <span className="text-[10px] text-gray-400 uppercase font-mono">Layout</span>
                <span className="text-xs font-semibold text-white truncate max-w-full">{property.beds} BHK</span>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-white/5 border border-white/5">
                <ArrowUpRight className="w-4 h-4 text-[#D4AF37] mb-1" />
                <span className="text-[10px] text-gray-400 uppercase font-mono">Frontage</span>
                <span className="text-xs font-semibold text-white truncate max-w-full">{property.frontage || 'Premium'}</span>
              </div>
            )}

            {property.baths ? (
              <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-white/5 border border-white/5">
                <Bath className="w-4 h-4 text-[#D4AF37] mb-1" />
                <span className="text-[10px] text-gray-400 uppercase font-mono">Baths</span>
                <span className="text-xs font-semibold text-white truncate max-w-full">{property.baths} Bath</span>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-white/5 border border-white/5">
                <MapPin className="w-4 h-4 text-[#D4AF37] mb-1" />
                <span className="text-[10px] text-gray-400 uppercase font-mono">Region</span>
                <span className="text-xs font-semibold text-white truncate max-w-full">Raipur</span>
              </div>
            )}
          </div>
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-2 gap-3 mt-auto">
          {/* View Details Button */}
          <button
            onClick={() => onInquireClick(property)}
            className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 hover:bg-white/10 text-xs font-bold text-white transition-all text-center flex items-center justify-center space-x-1"
          >
            <span>Learn More</span>
          </button>

          {/* Premium WhatsApp Button */}
          <a
            href={makeWhatsAppUrlForProperty(property)}
            target="_blank"
            rel="noreferrer"
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500/10 to-[#D4AF37]/15 border border-[#D4AF37]/30 hover:border-[#D4AF37] text-xs font-bold text-[#D4AF37] hover:text-white transition-all text-center flex items-center justify-center space-x-1.5 hover:bg-gradient-to-r hover:from-emerald-600 hover:to-amber-500 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)]"
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
            <span>Inquiry</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
