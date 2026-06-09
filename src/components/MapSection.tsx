/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Navigation, Compass, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function MapSection() {
  const mapAddressQuery = encodeURIComponent('Kamal Vihar Sector 5 Canal Road Raipur Chhattisgarh 492001');
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${mapAddressQuery}`;
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapAddressQuery}`;

  // Iframe search query source representation for secure embed (points to Kamal Vihar area)
  const mapEmbedIframeSrc = `https://maps.google.com/maps?q=Kamal%20Vihar%20Sector%205%20Canal%20Road%20Raipur%20Chhattisgarh&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="map-section" className="relative py-20 bg-[#0B1F3A] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Informative text column */}
          <div className="lg:col-span-1 p-6 sm:p-8 rounded-2xl bg-[#071325]/90 border border-white/10 hover:border-[#D4AF37]/30 flex flex-col justify-between shadow-2xl relative">
            <div className="absolute top-4 right-4 text-[#D4AF37]/15 font-serif text-8xl inline-block pointer-events-none select-none">
              📍
            </div>

            <div className="z-10">
              <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                HEADQUARTERS LOCUS
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight mb-4">
                Visit Our Corporate Office
              </h3>
              <div className="w-12 h-1 bg-[#D4AF37] mb-6" />
              
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6">
                Our main consulting office is strategically located in the fast-growing Kamal Vihar smart city corridor. Walk in to inspect live survey maps, verify localized boundary registries, and participate in direct buyer-seller negotiations.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-mono">Address Address</span>
                    <span className="text-xs sm:text-sm text-white font-medium leading-relaxed">
                      {BUSINESS_INFO.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Compass className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-mono">Operating Zone</span>
                    <span className="text-xs sm:text-sm text-amber-200 font-medium">
                      Raipur Metropolitan & Surrounding Chhattisgarh Corridors
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Action buttons */}
            <div className="grid grid-cols-2 gap-3 mt-8 z-10 pt-4 border-t border-white/5">
              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-xs font-bold text-white transition-all text-center flex items-center justify-center space-x-1.5 hover:bg-white/10"
              >
                <Navigation className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Directions</span>
              </a>

              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-[#D4AF37]/15 border border-[#D4AF37]/40 hover:border-[#D4AF37] text-xs font-bold text-[#D4AF37] hover:text-white transition-all text-center flex items-center justify-center space-x-1.5"
              >
                <span>Full Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Interactive Google Map Frame column */}
          <div className="lg:col-span-2 relative min-h-[300px] h-full lg:min-h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            {/* Embedded map object */}
            <iframe
              title="Best Property Deals Location"
              src={mapEmbedIframeSrc}
              className="w-full h-full min-h-[350px] lg:min-h-full border-0 filter grayscale invert contrast-[1.1] opacity-80"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Luxury glowing rim overlay */}
            <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl shadow-[inset_0_0_40px_rgba(11,31,58,0.8)]" />
          </div>

        </div>
      </div>
    </section>
  );
}
