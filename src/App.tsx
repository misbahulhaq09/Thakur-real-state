/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building, Phone, MessageSquare, Landmark, HelpCircle, 
  MapPin, CheckCircle2, Star, ChevronLeft, ChevronRight, 
  ArrowUp, Sparkles, ShieldCheck, Mail, Calendar, Clock,
  ArrowUpRight, Award, CornerDownRight, Handshake, Users2, X, ShieldAlert
} from 'lucide-react';

import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import PropertyCard from './components/PropertyCard';
import AdminDashboard from './components/AdminDashboard';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import MapSection from './components/MapSection';

import { DEFAULT_WEBSITE_CONFIG, WebsiteConfig } from './defaultConfig';
import { Property } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showPropertyDetailModal, setShowPropertyDetailModal] = useState(false);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Dynamic CMS Configuration loaded directly from local storage with fallbacks
  const [websiteConfig, setWebsiteConfig] = useState<WebsiteConfig>(() => {
    const cached = localStorage.getItem('simnani_estates_config');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (err) {
        // Fallback below
      }
    }
    return DEFAULT_WEBSITE_CONFIG;
  });

  // Background Hero cyclic slide index
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);

  // Auto-rotating banners
  useEffect(() => {
    if (!websiteConfig.heroBanners || websiteConfig.heroBanners.length <= 1) return;
    const interval = setInterval(() => {
      setActiveBannerIndex((prev) => (prev + 1) % websiteConfig.heroBanners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [websiteConfig.heroBanners]);

  // Initial Seed for Leads demo & Scroll monitoring side-effect
  useEffect(() => {
    const verifySeeding = () => {
      const defaultBuy = [
        {
          id: 'buy-seeding-1',
          fullName: 'Suresh Rao',
          phone: '+91 94250 12345',
          propertyType: 'Residential',
          preferredLocation: 'VIP Road Area',
          budgetRange: 'Above ₹1.5 Crore',
          message: 'Looking for a premium east-facing 4 BHK independent bungalow with a small pool. Ready registry in hand.',
          createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
          status: 'new'
        },
        {
          id: 'buy-seeding-2',
          fullName: 'Meenakshi Dubey',
          phone: '+91 70002 98765',
          propertyType: 'Commercial',
          preferredLocation: 'VIP Road Corner',
          budgetRange: '₹80L - ₹1.5 Crore',
          message: 'Want to acquire a high-frontage ground floor commercial shop suitable for retail chemist franchise.',
          createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
          status: 'new'
        }
      ];

      const defaultSell = [
        {
          id: 'sell-seeding-1',
          fullName: 'Dinesh Mishra',
          phone: '+91 88899 77766',
          propertyType: 'Agricultural',
          propertySize: '3.5 Acres',
          mapLocationLink: 'https://maps.app.goo.gl/35AgriRaipur',
          frontage: '120 Ft facing highway',
          depth: '300 Ft deep boundary',
          expectedPrice: '₹1.60 Crore total',
          message: 'Clear records, mutation done, single owner. Land touching Abhanpur main arterial road Raipur.',
          createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
          status: 'new'
        }
      ];

      const defaultContact = [
        {
          id: 'contact-seeding-1',
          fullName: 'Vikash Dani',
          phone: '+91 77140 55667',
          message: 'Do you charge consulting fees from buyers, or is commission strictly from sellers side? Please clarify.',
          createdAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
          status: 'new'
        }
      ];

      if (!localStorage.getItem('simnani_estates_buy_leads')) {
        localStorage.setItem('simnani_estates_buy_leads', JSON.stringify(defaultBuy));
      }
      if (!localStorage.getItem('simnani_estates_sell_leads')) {
        localStorage.setItem('simnani_estates_sell_leads', JSON.stringify(defaultSell));
      }
      if (!localStorage.getItem('simnani_estates_contact_leads')) {
        localStorage.setItem('simnani_estates_contact_leads', JSON.stringify(defaultContact));
      }
    };

    verifySeeding();

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync Search Engine Crawlers head metadata dynamically 
  useEffect(() => {
    document.title = websiteConfig.seoTitle || "SIMNANI ESTATES | Raipur";
    
    // Dynamic Description crawler
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', websiteConfig.seoMetaDescription || "");

    // Dynamic Keywords crawler
    let keywordsTag = document.querySelector('meta[name="keywords"]');
    if (!keywordsTag) {
      keywordsTag = document.createElement('meta');
      keywordsTag.setAttribute('name', 'keywords');
      document.head.appendChild(keywordsTag);
    }
    keywordsTag.setAttribute('content', websiteConfig.seoKeywordsString || "");
    
    // Json-LD Structured Schema dynamic placement
    const structuredSchema = {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      "name": websiteConfig.logoText,
      "image": websiteConfig.logoUrl || "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format",
      "telephone": websiteConfig.phoneRaw,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": websiteConfig.address,
        "addressLocality": "Raipur",
        "addressRegion": "Chhattisgarh",
        "postalCode": "492001",
        "addressCountry": "IN"
      },
      "priceRange": "₹₹",
      "knowsAbout": ["Real Estate Raipur", "Agricultural lands", "Commercial plots", "Naya Raipur properties"],
      "founder": {
        "@type": "Person",
        "name": websiteConfig.consultantName
      }
    };

    const existingSchemaScript = document.getElementById('seo-schema-jsonld');
    if (existingSchemaScript) {
      existingSchemaScript.innerHTML = JSON.stringify(structuredSchema);
    } else {
      const script = document.createElement('script');
      script.id = 'seo-schema-jsonld';
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify(structuredSchema);
      document.head.appendChild(script);
    }
  }, [websiteConfig]);

  const openPropertyDetail = (prop: Property) => {
    setSelectedProperty(prop);
    setShowPropertyDetailModal(true);
  };

  const initPropertyWhatsApp = (prop: Property) => {
    const text = `Hello Simnani Estates Raipur! I am interested in details regarding: "${prop.name}" situated in "${prop.location}" listed at "${prop.price}". Please guide with survey records.`;
    window.open(`https://wa.me/${websiteConfig.phoneRaw.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank', 'noreferrer,noopener');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Safe callback updates injected directly to AdminDashboard CMS
  const handleConfigStateChange = (updated: WebsiteConfig) => {
    setWebsiteConfig(updated);
  };

  if (isLoading) {
    return (
      <LoadingScreen 
        config={websiteConfig} 
        onComplete={() => setIsLoading(false)} 
      />
    );
  }

  // Section visibility selectors
  const { sections } = websiteConfig;

  return (
    <div className="bg-[#071325] text-slate-100 min-h-screen relative font-sans overflow-x-hidden selection:bg-[#D4AF37]/30 selection:text-white">
      
      {/* Decorative desktop gold highlights framing the UI nicely */}
      <div className="fixed inset-y-0 left-0 w-1 bg-gradient-to-b from-[#0B1F3A] via-[#D4AF37]/30 to-[#0B1F3A] z-45 hidden md:block" />
      <div className="fixed inset-y-0 right-0 w-1 bg-gradient-to-b from-[#0B1F3A] via-[#D4AF37]/30 to-[#0B1F3A] z-45 hidden md:block" />

      {/* Main Dynamic Header and Navigation */}
      <Navbar 
        onAdminToggle={() => setIsAdminMode(!isAdminMode)} 
        isAdminMode={isAdminMode} 
        config={websiteConfig}
      />

      <AnimatePresence mode="wait">
        {isAdminMode ? (
          <motion.div
            key="portal-area"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
          >
            <AdminDashboard 
              config={websiteConfig}
              onConfigChange={handleConfigStateChange}
              onClose={() => setIsAdminMode(false)}
            />
          </motion.div>
        ) : (
          <motion.div
            key="site-area"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* 1. HERO HOME SECT */}
            {sections.showHome && (
              <section id="home" className="min-h-screen relative flex items-center pt-24 overflow-hidden bg-[#071325]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    
                    {/* Main Hero Bento Tile */}
                    <div className="col-span-12 lg:col-span-8 rounded-3xl relative overflow-hidden border border-white/10 shadow-2xl bg-gradient-to-br from-[#0B1F3A] to-[#122e51] p-6 sm:p-10 flex flex-col justify-end min-h-[460px] lg:min-h-[550px]">
                      
                      {/* Carousel fade effects of custom banner images */}
                      <div className="absolute inset-0 z-0">
                        {websiteConfig.heroBanners && websiteConfig.heroBanners.map((banner, idx) => (
                          <motion.img
                            key={banner}
                            src={banner}
                            alt="Raipur Elite Properties"
                            referrerPolicy="no-referrer"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: idx === activeBannerIndex ? 0.38 : 0 }}
                            transition={{ duration: 1.5 }}
                            className="absolute inset-0 w-full h-full object-cover object-center filter select-none brightness-75 bg-blend-soft-light"
                          />
                        ))}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/60 to-transparent" />
                      </div>

                      <div className="relative z-10">
                        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                          <span className="text-[10px] sm:text-xs font-bold font-mono tracking-widest text-[#D4AF37] uppercase">
                            Premium Property Consultant Office • {websiteConfig.operatingArea}
                          </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-sans tracking-tight text-white leading-tight mb-4">
                          {websiteConfig.heroTitle} <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-500 bg-clip-text text-transparent">{websiteConfig.heroHighlight}</span>
                        </h1>

                        <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mb-8">
                          {websiteConfig.heroSubtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <a
                            href="#featured"
                            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] hover:from-[#D4AF37] hover:to-amber-400 text-[#0B1F3A] text-xs font-bold uppercase tracking-wider text-center transition-all shadow-md shadow-[#D4AF37]/10"
                          >
                            Explore Catalogue Listings
                          </a>

                          <a
                            href={`https://wa.me/${websiteConfig.phoneRaw.replace(/\D/g, '')}?text=${encodeURIComponent(websiteConfig.whatsappText)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/45 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center space-x-2"
                          >
                            <MessageSquare className="w-4 h-4 text-emerald-400" />
                            <span>WhatsApp Helpline</span>
                          </a>

                          <a
                            href={`tel:${websiteConfig.phoneRaw}`}
                            className="px-6 py-3.5 rounded-xl bg-[#0B1F3A] border border-white/10 hover:border-slate-500 hover:bg-white/5 text-white text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center space-x-2"
                          >
                            <Phone className="w-4 h-4 text-[#D4AF37]" />
                            <span>Direct Dial</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Consultant Bento Sidebar panel (Right) */}
                    <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 justify-between">
                      <div className="p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden flex flex-col justify-center items-center text-center flex-1">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

                        <div className="w-20 h-20 rounded-full border-2 border-[#D4AF37] p-1 mb-4 flex items-center justify-center">
                          <div className="w-full h-full rounded-full bg-[#0B1F3A] flex items-center justify-center border border-white/10">
                            <span className="text-[#D4AF37] text-2xl font-bold tracking-tighter">TRS</span>
                          </div>
                        </div>

                        <h4 className="text-white text-lg font-bold leading-tight font-sans">{websiteConfig.consultantName}</h4>
                        <span className="text-[10px] text-[#D4AF37] font-mono tracking-widest uppercase block mt-1.5 font-bold">
                          {websiteConfig.consultantTitle}
                        </span>
                        
                        <p className="text-xs text-slate-355 leading-relaxed italic my-4 px-2">
                          "I guide Chhattisgarh’s elite families and logistics networks to secure registry mutative lands, commercial layouts, and premium residential plots."
                        </p>

                        <div className="flex gap-1 mb-6">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                          ))}
                        </div>

                        <a
                          href="#about"
                          className="text-xs font-bold text-[#D4AF37] hover:text-white transition-all flex items-center justify-between group border border-[#D4AF37]/45 rounded-xl px-5 py-2.5 bg-[#D4AF37]/5 w-full"
                        >
                          <span>DISCOVER VERIFICATION CODES</span>
                          <span className="transform group-hover:translate-x-1.5 transition-transform">→</span>
                        </a>
                      </div>

                      {/* Homepage Stats Grid */}
                      {sections.showStats && (
                        <div className="grid grid-cols-3 gap-3">
                          {websiteConfig.stats && websiteConfig.stats.map((stat, i) => (
                            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-md hover:border-[#D4AF37]/30 transition-colors">
                              <span className="text-xl sm:text-2xl font-bold font-mono text-[#D4AF37] block leading-none mb-1">
                                {stat.val}
                              </span>
                              <span className="text-[8px] sm:text-[9px] text-gray-400 font-bold uppercase tracking-wider font-sans leading-tight">
                                {stat.desc}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              </section>
            )}

            {/* TRUST BADGES TICKER */}
            <section id="trust-ticker" className="py-8 bg-[#0B1F3A] border-b border-white/10 relative z-10 overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center md:text-left">
                  {websiteConfig.trustBadges && websiteConfig.trustBadges.map((badge) => (
                    <div key={badge.id} className="flex items-center space-x-2 shrink-0 px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" strokeWidth={2.5} />
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-200">
                        {badge.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 2. ABOUT US SECT */}
            {sections.showAbout && (
              <section id="about" className="py-24 bg-[#071325] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    
                    <div className="lg:col-span-7 bg-[#0b1f3a]/40 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col justify-between">
                      <div>
                        <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                          {websiteConfig.aboutSubtitle}
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-6">
                          {websiteConfig.aboutTitle}
                        </h2>
                        <div className="w-16 h-[3px] bg-[#D4AF37] mb-8" />
                        
                        <p className="text-gray-300 text-sm leading-relaxed mb-6 font-sans">
                          {websiteConfig.aboutDesc1}
                        </p>

                        <p className="text-gray-300 text-sm leading-relaxed mb-8">
                          {websiteConfig.aboutDesc2}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                          {websiteConfig.aboutHighlights && websiteConfig.aboutHighlights.map((point, idx) => (
                            <div key={idx} className="flex items-start space-x-2">
                              <span className="text-[#D4AF37] font-bold text-xs mt-0.5">◆</span>
                              <span className="text-xs text-slate-200 font-medium leading-tight">{point}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 items-center pt-6 border-t border-white/5 mt-4">
                        <a
                          href="#inquiries"
                          className="px-6 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#D4AF37]/10"
                        >
                          Schedule SUV Spot Survey
                        </a>
                        
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping shrink-0" />
                          <span className="text-xs text-slate-350 font-semibold uppercase font-mono">
                            OFFICE CALL: {websiteConfig.phone}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 relative">
                      <div className="relative h-full min-h-[380px] rounded-3xl overflow-hidden border border-white/10 group shadow-2xl">
                        <img
                          src={websiteConfig.aboutImageUrl}
                          alt="Imran Ali inspection"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover transform hover:scale-103 transition-transform duration-700 filter brightness-[0.8]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-transparent to-transparent opacity-70" />
                        
                        {/* Status Badge overlay */}
                        <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#071325]/95 backdrop-blur-md border border-white/10 text-white shadow-xl">
                          <div className="flex items-center space-x-2 mb-2">
                            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                            <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase font-bold">{websiteConfig.aboutBadgeTitle}</span>
                          </div>
                          <p className="text-xs text-gray-400 leading-relaxed font-sans mt-1">
                            {websiteConfig.aboutBadgeDesc}
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </section>
            )}

            {/* 3. APP SERVICES SECT */}
            {sections.showServices && (
              <section id="services" className="py-24 bg-[#0B1F3A] relative overflow-hidden">
                <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-t from-[#071325] to-transparent pointer-events-none" />
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                  <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                      SPECIALIZED CHANNELS
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4">
                      Taxonomy of Services
                    </h2>
                    <div className="w-16 h-[3px] bg-[#D4AF37] mx-auto mb-6" />
                    <p className="text-gray-300 text-xs sm:text-sm">
                      Meticulous, structured end-to-end consulting for high-net-worth citizens and commercial warehouse managers across Raipur.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {websiteConfig.services && websiteConfig.services.map((serv, index) => {
                      const isDoubleWidth = index === 0 || index === 2 || index === 6;
                      return (
                        <motion.div
                          key={serv.id}
                          whileHover={{ y: -5, borderColor: 'rgba(212, 175, 55, 0.45)' }}
                          className={`p-6 sm:p-8 rounded-3xl border shadow-xl flex flex-col justify-between h-full transition-all duration-300 ${
                            isDoubleWidth 
                              ? 'lg:col-span-2 bg-[#071325] border-[#D4AF37]/20 shadow-[0_12px_28px_rgba(212,175,55,0.03)]' 
                              : 'lg:col-span-1 bg-[#071325]/50 border-white/5 hover:border-[#D4AF37]/20 shadow-md'
                          }`}
                        >
                          <div>
                            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] mb-5">
                              <Building className="w-5 h-5" />
                            </div>

                            <h3 className="text-base font-bold text-white mb-2 leading-tight tracking-wide">{serv.title}</h3>
                            <p className="text-gray-300 text-xs leading-relaxed mb-6">{serv.description}</p>
                          </div>

                          <a
                            href="#inquiries"
                            className="text-[10px] font-bold text-[#D4AF37] tracking-widest uppercase hover:text-white transition-colors flex items-center space-x-1"
                          >
                            <span>Book Consultation Form</span>
                            <span>→</span>
                          </a>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* 4. FEATURED CATALOGUE PROPERTIES SECT */}
            {sections.showFeatured && (
              <section id="featured" className="py-24 bg-[#071325] relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                  
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
                    <div className="mb-6 md:mb-0 max-w-2xl">
                      <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                        LUXURY DIRECTORY
                      </span>
                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-3">
                        Featured Properties in Raipur
                      </h2>
                      <p className="text-gray-300 text-xs sm:text-sm">
                        Directly mutative properties, verified highway plots, and commercial structures ready for fast registry execution.
                      </p>
                    </div>

                    <div className="shrink-0 flex items-center space-x-2 p-3 bg-white/5 border border-white/10 rounded-xl">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[9px] font-mono font-bold tracking-wider text-slate-350 uppercase">
                        Dynamic CMS Active state
                      </span>
                    </div>
                  </div>

                  {/* Listings grid mapping directly from websiteConfig.properties */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {websiteConfig.properties && websiteConfig.properties.map((prop) => (
                      <PropertyCard 
                        key={prop.id} 
                        property={prop} 
                        onInquireClick={openPropertyDetail} 
                      />
                    ))}
                  </div>

                  <div className="mt-12 text-center p-8 bg-gradient-to-r from-white/5 to-transparent border border-white/10 rounded-2xl max-w-3xl mx-auto">
                    <p className="text-xs sm:text-sm text-slate-200 mb-4 font-normal leading-relaxed">
                      We hold physical title records of over <strong>150+ residential plots</strong>, <strong>45+ multi-tier commercial showrooms</strong> on Canal Road and Ring Road, and strategic warehouse plots.
                    </p>
                    <a
                      href="#inquiries"
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#D4AF37] uppercase tracking-widest hover:text-white transition-colors"
                    >
                      <span>File custom sourcing inquiry</span>
                      <span>→</span>
                    </a>
                  </div>

                </div>
              </section>
            )}

            {/* 5. USER INQUIRIES SUBMISSION SECT */}
            {sections.showInquiries && (
              <ContactSection config={websiteConfig} />
            )}

            {/* 6. VERIFIED CLIENT REVIEWS CAROUSEL SECT */}
            {sections.showReviews && websiteConfig.reviews && websiteConfig.reviews.length > 0 && (
              <section id="reviews" className="py-24 bg-[#071325] relative overflow-hidden">
                <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                  <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                    VERIFIED CLIENT REVIEWS
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
                    Bilingual Citizen Opinions
                  </h2>

                  <div className="flex items-center justify-center space-x-1.5 mb-8">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current text-[#D4AF37]" />
                      ))}
                    </div>
                    <span className="text-xs sm:text-sm font-bold font-mono uppercase tracking-widest text-white pl-2">
                      5.0★ rating averages
                    </span>
                  </div>

                  <div className="relative min-h-[220px] max-w-2xl mx-auto flex items-center justify-center">
                    {websiteConfig.reviews.map((rev, index) => {
                      const isActive = index === activeReviewIndex;
                      return (
                        <AnimatePresence key={rev.id} mode="wait">
                          {isActive && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              transition={{ duration: 0.45 }}
                              className="p-8 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 shadow-2xl relative w-full text-center"
                            >
                              <span className="text-slate-500/10 text-6xl font-serif absolute top-3 left-6 select-none pointer-events-none">“</span>
                              <p className="text-sm sm:text-base text-slate-200 italic leading-relaxed mb-6 font-sans">
                                "{rev.comment}"
                              </p>
                              <div className="text-xs font-bold text-[#D4AF37] font-mono tracking-widest uppercase">
                                — {rev.name}, {rev.location}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-center space-x-2 mt-8">
                    {websiteConfig.reviews.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveReviewIndex(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                          i === activeReviewIndex ? 'bg-[#D4AF37] scale-125' : 'bg-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* 7. ASSETS GALLERY GRIDS SECT */}
            {sections.showGallery && (
              <GallerySection config={websiteConfig} />
            )}

            {/* 8. ADDRESS DIRECTORIES SECT */}
            {sections.showContact && (
              <section id="contact" className="py-20 bg-[#0B1F3A] relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
                    
                    <div className="p-8 rounded-2xl bg-[#071325]/90 border border-white/10 flex flex-col justify-between shadow-2xl">
                      <div className="space-y-6">
                        <div>
                          <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                            DIRECT DIRECTORY
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                            Corporate Cabin Office
                          </h3>
                          <div className="w-12 h-[3px] bg-[#D4AF37] mt-3" />
                        </div>

                        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                          Visit us for high-discretion investment conversations. We review map registries, municipal planning drawings, and mutative records in-office.
                        </p>

                        <div className="space-y-5">
                          <div className="flex items-start space-x-3">
                            <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-[9px] text-gray-500 font-mono block uppercase">Principal Consultant</span>
                              <span className="text-sm font-bold text-white block">{websiteConfig.consultantName}</span>
                              <a href={`tel:${websiteConfig.phoneRaw}`} className="text-[#D4AF37] hover:underline font-bold text-sm block mt-0.5">
                                {websiteConfig.phone}
                              </a>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-[9px] text-gray-500 font-mono block uppercase">Registered Address</span>
                              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans max-w-sm">
                                {websiteConfig.address}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-[9px] text-gray-500 font-mono block uppercase">Operating Schedule</span>
                              <span className="text-xs sm:text-sm text-slate-250 block">
                                {websiteConfig.operatingHours} (Monday – Saturday)
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-8 border-t border-white/5 mt-8 flex flex-wrap gap-3">
                        <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] text-gray-400 uppercase font-bold font-mono select-none">
                          ✔ GOVT RERA COMPASS
                        </span>
                        <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] text-gray-400 uppercase font-bold font-mono select-none">
                          🌟 5/5 STAR BENCHMARK
                        </span>
                      </div>
                    </div>

                    <div className="p-8 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 shadow-2xl flex flex-col justify-between">
                      <div className="w-full">
                        <h4 className="text-base font-bold text-white uppercase tracking-wider mb-4 font-sans flex items-center space-x-2">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#D4AF37]" />
                          <span>Direct Messaging Interface</span>
                        </h4>

                        <div className="mb-6 rounded-xl bg-[#D4AF37]/5 p-4 border border-[#D4AF37]/20 text-xs text-amber-200/90 leading-relaxed font-sans">
                          📌 Submitting your buyer criteria or seller expectations feeds the <strong>Consultant Portal</strong> records instantly. Imran Ali reviews entries twice daily.
                        </div>

                        <a
                          href="#inquiries"
                          className="w-full py-4 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs uppercase tracking-widest text-center block shadow-lg shadow-[#D4AF37]/5"
                        >
                          Register Buyer / Seller Request
                        </a>

                        <div className="text-center my-6 text-slate-400 font-mono text-[9px] uppercase tracking-widest">
                          OR RESPOND VIA WHATSAPP HELPLINE
                        </div>

                        <a
                          href={`https://wa.me/${websiteConfig.phoneRaw.replace(/\D/g, '')}?text=${encodeURIComponent(websiteConfig.whatsappText)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest text-center flex items-center justify-center space-x-2 transition-all"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>Launch Express WhatsApp Chat</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </section>
            )}

            {/* 9. EMBEDDED GOOGLE MAP RE-NAVIGATIONS SECT */}
            {sections.showMap && (
              <MapSection config={websiteConfig} />
            )}

            {/* DYNAMIC COMPREHENSIVE FOOTER */}
            <footer className="py-16 bg-[#071325] border-t border-white/5 relative">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
                  
                  <div className="md:col-span-4 space-y-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">🏠</span>
                      <span className="text-sm font-black tracking-widest text-white">{websiteConfig.logoText}</span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                      Premium real estate assets search, strategic mutative registry checkups, and transparent property deals across Raipur, Chhattisgarh.
                    </p>
                    <p className="text-[#D4AF37] text-xs font-semibold uppercase tracking-wider font-mono">
                      Buy • Sell • Rent • Invest
                    </p>
                  </div>

                  <div className="md:col-span-4">
                    <h4 className="text-[#D4AF37] font-bold font-mono tracking-widest text-xs uppercase mb-4">
                      Property Classes
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-400">
                      <li>• Residential Plots & Villas VIP Road</li>
                      <li>• Commercial Showrooms VIP Road</li>
                      <li>• Agricultural Lands Dhamtari Highway Corridor</li>
                      <li>• Industrial PEB Storage Warehouses Raipur</li>
                      <li>• Office Spaces Currency Tower</li>
                    </ul>
                  </div>

                  <div className="md:col-span-4 space-y-4">
                    <h4 className="text-[#D4AF37] font-bold font-mono tracking-widest text-xs uppercase mb-4">
                      Headquarters Address
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      {websiteConfig.address}
                    </p>
                    <div className="text-xs text-white font-medium">
                      Phone: <a href={`tel:${websiteConfig.phoneRaw}`} className="text-[#D4AF37] hover:underline font-mono">{websiteConfig.phone}</a>
                    </div>
                  </div>

                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
                  <p className="mb-4 sm:mb-0 font-mono text-[10px]">
                    © 2026 {websiteConfig.logoText}. All Rights Reserved.
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono tracking-wider uppercase text-gray-400">
                      Dynamic CMS Managed by {websiteConfig.consultantName}
                    </span>
                  </div>
                </div>

              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FIXED ACTIONS FLOATING ROW */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        {/* Scroll back to top */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-[#0B1F3A]/90 backdrop-blur-md border border-[#D4AF37]/50 text-[#D4AF37] hover:text-white hover:bg-[#D4AF37] shadow-xl transition-all cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Dynamic Mobile prefilled Phone Dial shortcut */}
        <a
          href={`tel:${websiteConfig.phoneRaw}`}
          className="p-3.5 rounded-full bg-[#0B1F3A] text-white border border-[#D4AF37]/55 hover:bg-[#D4AF37] shadow-2xl transition-all text-center flex items-center justify-center cursor-pointer"
          title="Direct Consultation Direct Call"
        >
          <Phone className="w-5 h-5 text-[#D4AF37]" />
        </a>

        {/* Dynamic Mobile WhatsApp overlay */}
        <a
          href={`https://wa.me/${websiteConfig.phoneRaw.replace(/\D/g, '')}?text=${encodeURIComponent(websiteConfig.whatsappText)}`}
          target="_blank"
          rel="noreferrer"
          className="p-3.5 rounded-full bg-emerald-600 text-white border border-emerald-400/40 hover:bg-emerald-500 shadow-2xl transition-all text-center flex items-center justify-center animate-bounce cursor-pointer"
          title="WhatsApp Consult"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
      </div>

      {/* INDIVIDUAL PROPERTY SPECIFIC HIGHLIGHTS DETAILS LIGHTBOX */}
      <AnimatePresence>
        {showPropertyDetailModal && selectedProperty && (
          <motion.div
            id="detail-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPropertyDetailModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
          >
            <motion.div
              id="detail-modal-content"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full rounded-3xl bg-[#0B1F3A] border-2 border-[#D4AF37]/60 overflow-hidden shadow-2xl relative flex flex-col text-slate-100 max-h-[90vh]"
            >
              <div className="relative aspect-[16/9] w-full shrink-0">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setShowPropertyDetailModal(false)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white border border-white/20 hover:border-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 text-[8px] bg-[#D4AF37]/20 border border-[#D4AF37]/55 text-[#D4AF37] uppercase tracking-widest font-mono rounded inline-block mb-1.5">
                      {selectedProperty.type}
                    </span>
                    <h3 className="text-xl font-bold text-white leading-tight font-sans">
                      {selectedProperty.name}
                    </h3>
                  </div>
                  <span className="text-lg sm:text-xl font-bold text-[#D4AF37] font-mono shrink-0 pl-4">{selectedProperty.price}</span>
                </div>

                <div className="flex items-center space-x-1.5 text-slate-350 text-xs">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span>{selectedProperty.location}</span>
                </div>

                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-sans">
                  {selectedProperty.description}
                </p>

                <div>
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-bold mb-2">Amenities & Registry Status Checklist</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {selectedProperty.features && selectedProperty.features.map((feat, index) => (
                      <div key={index} className="flex items-center space-x-1.5 text-slate-205">
                        <span className="text-emerald-400 font-bold">✔</span>
                        <span className="text-slate-300">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 space-y-3">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">DISPATCH DIRECT SITE VISIT INQUIRY</h4>
                  
                  <div className="grid grid-cols-2 gap-3 pb-1">
                    <button
                      onClick={() => {
                        setShowPropertyDetailModal(false);
                        initPropertyWhatsApp(selectedProperty);
                      }}
                      className="py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 hover:brightness-105 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp Sourcing</span>
                    </button>

                    <a
                      href={`tel:${websiteConfig.phoneRaw}`}
                      className="py-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 hover:bg-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all text-center"
                    >
                      <Phone className="w-4 h-4 text-[#D4AF37]" />
                      <span>Call Principal</span>
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
