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
  ArrowUpRight, Award, CornerDownRight, Handshake, Users2, X
} from 'lucide-react';

import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import PropertyCard from './components/PropertyCard';
import AdminDashboard from './components/AdminDashboard';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import MapSection from './components/MapSection';

import { 
  BUSINESS_INFO, INSTANT_TRUST_BADGES, PROPERTIES, 
  SERVICES, WHY_CHOOSE_US_POINTS, REVIEWS 
} from './data';
import { Property } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  // Testimonial Carousel Index State
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Lead Modal prefill state
  const [showPropertyDetailModal, setShowPropertyDetailModal] = useState(false);

  // Initial Seeding & Config
  useEffect(() => {
    // 1. Setup default cache data so that Thakur Rupendra Singh's CRM has realistic entries immediately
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
          preferredLocation: 'Kamal Vihar Sector 5',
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
          message: 'Do you charge consulting fees from buyers, or is the commission strictly from sellers side? Please clarify.',
          createdAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
          status: 'new'
        }
      ];

      if (!localStorage.getItem('best_property_deals_buy_leads')) {
        localStorage.setItem('best_property_deals_buy_leads', JSON.stringify(defaultBuy));
      }
      if (!localStorage.getItem('best_property_deals_sell_leads')) {
        localStorage.setItem('best_property_deals_sell_leads', JSON.stringify(defaultSell));
      }
      if (!localStorage.getItem('best_property_deals_contact_leads')) {
        localStorage.setItem('best_property_deals_contact_leads', JSON.stringify(defaultContact));
      }
    };

    verifySeeding();

    // 2. Scroll detection for Back to Top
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

  // Auto sliding carousel for reviews
  useEffect(() => {
    if (isLoading || isAdminMode) return;
    const interval = setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isLoading, isAdminMode]);

  // Back to top scroll hook
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Structured Schema for SEO
  const structuredSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": BUSINESS_INFO.name,
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    "telephone": BUSINESS_INFO.phone,
    "url": "https://bestpropertydeals.raipur",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Kamal Vihar, Sector 5, Canal Road",
      "addressLocality": "Raipur",
      "addressRegion": "Chhattisgarh",
      "postalCode": "492001",
      "addressCountry": "IN"
    },
    "priceRange": "₹₹₹",
    "knowsAbout": ["Real Estate Raipur", "Villa sales", "Agricultural land Raipur", "Commercial showrooms Raipur"],
    "founder": {
      "@type": "Person",
      "name": BUSINESS_INFO.consultant
    }
  };

  // Meta Tags configuration simulation (runs inside side effect for compliance)
  useEffect(() => {
    document.title = "Best Property Deals | Premium Real Estate Consultant Raipur";
    
    // Inject schema tag in head
    const existingScript = document.getElementById('seo-schema');
    if (!existingScript) {
      const script = document.createElement('script');
      script.id = 'seo-schema';
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify(structuredSchema);
      document.head.appendChild(script);
    }
  }, []);

  const openPropertyDetail = (prop: Property) => {
    setSelectedProperty(prop);
    setShowPropertyDetailModal(true);
  };

  const initPropertyWhatsApp = (prop: Property) => {
    const text = `Hello Best Property Deals, I am interested in: "${prop.name}" situated in "${prop.location}" listed for "${prop.price}". Please share full details and survey registry copies.`;
    window.open(`https://wa.me/917599999317?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="bg-[#071325] text-slate-100 min-h-screen relative font-sans overflow-x-hidden selection:bg-[#D4AF37]/30 selection:text-white">
      
      {/* Decorative ambient borders representing high-end desktop structure */}
      <div className="fixed inset-y-0 left-0 w-1 bg-gradient-to-b from-[#0B1F3A] via-[#D4AF37]/50 to-[#0B1F3A] z-40 hidden md:block" />
      <div className="fixed inset-y-0 right-0 w-1 bg-gradient-to-b from-[#0B1F3A] via-[#D4AF37]/50 to-[#0B1F3A] z-40 hidden md:block" />

      {/* Header */}
      <Navbar onAdminToggle={() => setIsAdminMode(!isAdminMode)} isAdminMode={isAdminMode} />

      {/* VIEW CONDITIONAL RENDERING */}
      {isAdminMode ? (
        <AdminDashboard onClose={() => setIsAdminMode(false)} />
      ) : (
        <>
          {/* LANDING HOMEPAGE */}

          {/* HERO SECTION */}
          <section id="home" className="min-h-screen relative flex items-center pt-24 overflow-hidden bg-[#071325]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* 1. Main Hero Bento Tile (Left) */}
                <div className="col-span-12 lg:col-span-8 rounded-3xl relative overflow-hidden border border-white/10 shadow-2xl bg-gradient-to-br from-[#0B1F3A] to-[#122e51] p-6 sm:p-10 flex flex-col justify-end min-h-[480px] lg:min-h-[550px]">
                  {/* Visual media backdrop embedded inside the tile */}
                  <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
                    <img
                      src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
                      alt="Luxury Real Estate Raipur"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center filter saturate-[0.85]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/60 to-transparent" />
                  </div>

                  <div className="relative z-10">
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                      <span className="text-[10px] sm:text-xs font-bold font-mono tracking-widest text-[#D4AF37] uppercase">
                        Premium Raipur Property Consultancy
                      </span>
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, y: 25 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.1 }}
                      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-sans tracking-tight text-white leading-tight mb-4"
                    >
                      Find Your <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-500 bg-clip-text text-transparent">Dream Property</span> in Raipur
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.2 }}
                      className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mb-8"
                    >
                      Buy, Sell & Rent Residential, Commercial, Agricultural and Industrial Properties with Trusted Local Experts. Personalized assistance from initial survey maps to final registry mutation.
                    </motion.p>

                    {/* Buttons Grid */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
                    >
                      <a
                        href="#featured"
                        className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] hover:from-[#D4AF37] hover:to-amber-400 text-[#0B1F3A] text-xs font-bold uppercase tracking-wider text-center transition-all shadow-md shadow-[#D4AF37]/10"
                      >
                        View Properties
                      </a>

                      <a
                        href={BUSINESS_INFO.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/45 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center space-x-2"
                      >
                        <MessageSquare className="w-4 h-4 text-emerald-400" />
                        <span>WhatsApp Now</span>
                      </a>

                      <a
                        href={`tel:${BUSINESS_INFO.phoneRaw}`}
                        className="px-6 py-3.5 rounded-xl bg-[#0B1F3A] border border-white/10 hover:border-slate-500 hover:bg-white/5 text-white text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center space-x-2"
                      >
                        <Phone className="w-4 h-4 text-[#D4AF37]" />
                        <span>Call Now</span>
                      </a>
                    </motion.div>
                  </div>
                </div>

                {/* Right columns combo inside Bento layout */}
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 justify-between">
                  {/* 2. Consultant Bento Tile */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', duration: 1.2, delay: 0.2 }}
                    className="p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden flex flex-col justify-center items-center text-center flex-1"
                  >
                    {/* Glowing golden sweep accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

                    <div className="w-20 h-20 rounded-full border-2 border-[#D4AF37] p-1 mb-4 flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-[#0B1F3A] flex items-center justify-center border border-white/10">
                        <span className="text-[#D4AF37] text-2xl font-bold tracking-tighter">TRS</span>
                      </div>
                    </div>

                    <h4 className="text-white text-lg font-bold leading-tight font-sans">Thakur Rupendra Singh</h4>
                    <span className="text-[10px] text-[#D4AF37] font-mono tracking-widest uppercase block mt-1.5 font-bold">Principal Property Consultant</span>
                    
                    <p className="text-xs text-slate-300 leading-relaxed italic my-4 px-2">
                      "I help Chhattisgarh elite families & industries safeguard their capital into verified, high-growth agricultural plots, strategic warehousing, and luxury bungalows."
                    </p>

                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                      ))}
                    </div>

                    <a
                      href="#about"
                      className="text-xs font-bold text-[#D4AF37] hover:text-white transition-all flex items-center justify-between group border border-[#D4AF37]/50 rounded-xl px-5 py-2.5 bg-[#D4AF37]/5 w-full"
                    >
                      <span>DISCOVER TRUST METHOD</span>
                      <span className="transform group-hover:translate-x-1.5 transition-transform">→</span>
                    </a>
                  </motion.div>

                  {/* 3. Micro Bento Stats Tile Card */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="grid grid-cols-2 gap-4"
                  >
                    {[
                      { val: '500+', desc: 'Properties Listed' },
                      { val: '300+', desc: 'Happy Clients' },
                      { val: '100+', desc: 'Successful Deals' },
                      { val: '5.0★', desc: 'Customer Rating' }
                    ].map((stat, i) => (
                      <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-md hover:border-[#D4AF37]/30 transition-colors">
                        <span className="text-2xl font-bold font-mono text-[#D4AF37] block leading-none mb-1">
                          {stat.val}
                        </span>
                        <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest font-sans">
                          {stat.desc}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </div>

              </div>
            </div>
          </section>

          {/* TRUST BADGES SECTION */}
          <section id="trust-badges" className="py-8 bg-[#0B1F3A] border-b border-white/10 relative z-10 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-center md:text-left">
                {INSTANT_TRUST_BADGES.map((badge) => (
                  <div key={badge.id} className="flex items-center space-x-2 shrink-0 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" strokeWidth={2.5} />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-200 font-sans">
                      {badge.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ABOUT US SECTION */}
          <section id="about" className="py-24 bg-[#071325] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Text explanation Bento Card */}
                <div className="lg:col-span-7 bg-[#0b1f3a]/40 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col justify-between">
                  <div>
                    <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                      ESTABLISHED CREDENTIAL
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-white mb-6">
                      About Best Property Deals
                    </h2>
                    <div className="w-16 h-[3px] bg-[#D4AF37] mb-8" />
                    
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                      Best Property Deals helps clients buy, sell, rent and invest in properties across Raipur. We specialize in residential, commercial, agricultural and industrial properties while offering transparent guidance, verified opportunities and professional support from inquiry to final registration.
                    </p>

                    <p className="text-gray-300 text-sm leading-relaxed mb-8">
                      Under the expert leadership of <strong className="text-white">Thakur Rupendra Singh</strong>, our consultancy has earned unparalleled customer goodwill. We prevent costly real estate blindspots by conducting exhaustive title search, boundary survey checks, mutation history audits, and local masterplan zoning reviews.
                    </p>

                    {/* Highlights checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      {[
                        'Exhaustive Title Mutative Verifications',
                        'Direct Interaction with Real Owners',
                        'Free Guided Site Visit in Premium SUV',
                        'Registry Stamp & Municipal mutation support'
                      ].map((point, i) => (
                        <div key={i} className="flex items-start space-x-2">
                          <span className="text-[#D4AF37] font-bold text-xs mt-0.5">◆</span>
                          <span className="text-xs text-slate-200 font-medium">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* WhatsApp click-to-contact */}
                  <div className="flex flex-wrap gap-4 items-center pt-6 border-t border-white/5 mt-4">
                    <a
                      href="#inquiries"
                      className="px-6 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#D4AF37]/10"
                    >
                      Plan Site Visit Today
                    </a>
                    
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping shrink-0" />
                      <span className="text-xs text-slate-300 font-semibold uppercase font-mono">Consultant: +91 75999 99317</span>
                    </div>
                  </div>
                </div>

                {/* Professional image section Bento Card */}
                <div className="lg:col-span-5 relative">
                  <div className="relative h-full min-h-[400px] rounded-3xl overflow-hidden border border-white/10 group shadow-2xl">
                    {/* Visual representative of consultant site inspection */}
                    <img
                      src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80"
                      alt="Thakur Rupendra Singh consultancy verification"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-transparent to-transparent opacity-75" />
                    
                    {/* Experience Badge overlay */}
                    <div className="absolute bottom-6 left-6 right-6 p-5 sm:p-6 rounded-2xl bg-[#071325]/90 backdrop-blur-md border border-white/10 text-white shadow-xl">
                      <div className="flex items-center space-x-3 mb-2">
                        <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
                        <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase font-bold">Guaranteed Safety</span>
                      </div>
                      <h4 className="text-sm font-bold font-sans uppercase">A-Z Genuineness Promised</h4>
                      <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                        Licensed registrar registry mutations and municipal transfer guarantees.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* SERVICES SECTION */}
          <section id="services" className="py-24 bg-[#0B1F3A] relative overflow-hidden">
            <div className="absolute bottom-0 left-0 right-0 h-[150px] bg-gradient-to-t from-[#071325] to-transparent pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              
              {/* Section Title */}
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                  SPECIALIZED CHANNELS
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-white mb-4">
                  Taxonomy of Services
                </h2>
                <div className="w-20 h-[3px] bg-[#D4AF37] mx-auto mb-6" />
                <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
                  We render meticulous end-to-end consulting for buying, selling, renting and leasing across eight distinct structural property categories.
                </p>
              </div>

              {/* Service Cards Layout in beautiful Bento style */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {SERVICES.map((service, index) => {
                  // Asymmetric bento spans for Rhythmical Layout
                  const isDoubleWidth = index === 0 || index === 5 || index === 6;
                  
                  return (
                    <motion.div
                      key={service.id}
                      whileHover={{ y: -6, borderColor: 'rgba(212, 175, 55, 0.4)' }}
                      className={`p-6 sm:p-8 rounded-3xl border shadow-xl flex flex-col justify-between h-full transition-all duration-300 ${
                        isDoubleWidth 
                          ? 'lg:col-span-2 bg-[#071325] border-[#D4AF37]/25 shadow-[0_15px_35px_rgba(212,175,55,0.05)]' 
                          : 'lg:col-span-1 bg-[#071325]/60 border-white/5 hover:border-[#D4AF37]/20 shadow-lg'
                      }`}
                    >
                      <div>
                        {/* Subdued Premium Icons selector mapping */}
                        <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-5">
                          {service.title.includes('Residential') && <Building className="w-5 h-5" />}
                          {service.title.includes('Commercial') && <Landmark className="w-5 h-5" />}
                          {service.title.includes('Agricultural') && <Landmark className="w-5 h-5" />}
                          {service.title.includes('Industrial') && <Award className="w-5 h-5" />}
                          {service.title.includes('Warehouse') && <Landmark className="w-5 h-5" />}
                          {service.title.includes('Construction') && <CornerDownRight className="w-5 h-5" />}
                          {service.title.includes('Investment') && <MessageSquare className="w-5 h-5" />}
                          {service.title.includes('Valuation') && <HelpCircle className="w-5 h-5" />}
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-white mb-2 font-sans tracking-wide">
                          {service.title}
                        </h3>
                        
                        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6">
                          {service.description}
                        </p>
                      </div>

                      <a
                        href="#inquiries"
                        className="text-[10px] font-bold text-[#D4AF37] tracking-widest uppercase hover:text-white transition-colors flex items-center space-x-1"
                      >
                        <span>Inquire service</span>
                        <span>→</span>
                      </a>
                    </motion.div>
                  );
                })}
              </div>

            </div>
          </section>

          {/* FEATURED PROPERTIES SECTION */}
          <section id="featured" className="py-24 bg-[#071325] relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              
              {/* Section Header */}
              <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
                <div className="mb-6 md:mb-0 max-w-2xl">
                  <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                    LUXURY CATALOGUE
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-white mb-3">
                    Featured Properties in Raipur
                  </h2>
                  <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
                    Explore verified bungalows, high-yield canal-facing showrooms, and investment agro-lands ready for registration.
                  </p>
                </div>
                
                {/* Visual Anchor */}
                <div className="shrink-0 flex items-center space-x-2 p-3 bg-white/5 border border-white/10 rounded-xl">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono font-bold tracking-wider text-slate-300 uppercase">
                    Cache updated today
                  </span>
                </div>
              </div>

              {/* Grid of properties */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PROPERTIES.map((property) => (
                  <PropertyCard 
                    key={property.id} 
                    property={property} 
                    onInquireClick={openPropertyDetail} 
                  />
                ))}
              </div>

              {/* Quick action card listing more */}
              <div className="mt-12 text-center p-8 bg-gradient-to-r from-white/5 to-white/0 border border-white/10 rounded-2xl max-w-3xl mx-auto">
                <p className="text-sm text-slate-200 mb-4 font-sans font-medium">
                  We have direct listings of <strong>150+ residential plots</strong> in Kamal Vihar Sectors 1-14, <strong>45+ warehouse configurations</strong> on Ring Road, and several agricultural parcels starting from ₹25 Lakhs.
                </p>
                <a
                  href="#inquiries"
                  className="inline-flex items-center space-x-2 text-xs font-bold text-[#D4AF37] uppercase tracking-widest hover:text-white transition-colors"
                >
                  <span>Request Custom Sourced Directory</span>
                  <span>→</span>
                </a>
              </div>

            </div>
          </section>

          {/* WHY CHOOSE US SECTION */}
          <section id="why-choose-us" className="py-24 bg-[#0B1F3A] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              
              {/* Section Header */}
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                  OUR PROFESSIONAL CODES
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-white mb-4">
                  Why Settle with Thakur Rupendra Singh?
                </h2>
                <div className="w-20 h-[3px] bg-[#D4AF37] mx-auto mb-6" />
                <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
                  We go beyond standard brokerage intermediation, offering end-to-end consulting that safeguards your real estate assets in Chhattisgarh.
                </p>
              </div>

              {/* Why Choose Us Points Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {WHY_CHOOSE_US_POINTS.map((point) => (
                  <div
                    key={point.id}
                    className="p-5 rounded-xl bg-white/5 border border-white/5 text-center flex flex-col items-center hover:border-[#D4AF37]/30 transition-colors"
                  >
                    <div className="mb-4 text-[#D4AF37]">
                      {point.title.includes('Verified') && <CheckCircle2 className="w-8 h-8" />}
                      {point.title.includes('Market') && <Building className="w-8 h-8" />}
                      {point.title.includes('Transparent') && <Handshake className="w-8 h-8" />}
                      {point.title.includes('Response') && <Clock className="w-8 h-8" />}
                      {point.title.includes('Visit') && <MapPin className="w-8 h-8" />}
                      {point.title.includes('Documentation') && <Landmark className="w-8 h-8" />}
                      {point.title.includes('Investment') && <Award className="w-8 h-8" />}
                      {point.title.includes('Satisfaction') && <Users2 className="w-8 h-8" />}
                    </div>
                    
                    <h4 className="text-base font-bold text-white mb-2 font-sans tracking-wide">
                      {point.title}
                    </h4>
                    
                    <p className="text-gray-300 text-xs leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* CONTACT & FORMS PANEL SECTION */}
          <ContactSection />

          {/* CLIENT REVIEWS TESTIMONIALS (Auto sliding with star animation) */}
          <section id="reviews" className="py-24 bg-[#071325] relative overflow-hidden">
            <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
              
              <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                CUSTOMER BENCHMARKING
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-white mb-3">
                Reviews from Local Citizens
              </h2>
              
              {/* Star Rating summary badge */}
              <div className="flex items-center justify-center space-x-1.5 mb-8">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-base font-black text-white font-mono uppercase tracking-widest pl-2">
                  5.0 ★ Star Rating
                </span>
              </div>

              {/* Sliding Card Frame */}
              <div className="relative min-h-[220px] max-w-3xl mx-auto flex items-center justify-center px-4">
                
                {REVIEWS.map((rev, index) => {
                  const isActive = index === activeReviewIndex;
                  return (
                    <AnimatePresence key={rev.id} mode="wait">
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95, y: 15 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -15 }}
                          transition={{ duration: 0.5 }}
                          className="p-8 sm:p-10 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 shadow-2xl relative w-full text-center"
                        >
                          <span className="text-slate-400 text-5xl font-serif inline-block absolute top-2 left-6 text-slate-500/10 pointer-events-none select-none">
                            “
                          </span>

                          <p className="text-base sm:text-lg text-slate-200 italic leading-relaxed mb-6">
                            "{rev.comment}"
                          </p>

                          <div className="text-xs sm:text-sm font-bold text-[#D4AF37] font-sans tracking-wider uppercase">
                            — {rev.name}, {rev.location}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  );
                })}

              </div>

              {/* Slider Dots */}
              <div className="flex items-center justify-center space-x-2 mt-8">
                {REVIEWS.map((_, i) => (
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

          {/* GALLERY SECTION WITH MASONRY & LIGHTBOX */}
          <GallerySection />

          {/* CONTACT DIRECTORY & FORM FIELDS */}
          <section id="contact" className="py-20 bg-[#0B1F3A] relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
                
                {/* Left contact business card details */}
                <div className="p-8 rounded-2xl bg-[#071325]/90 border border-white/10 flex flex-col justify-between shadow-2xl">
                  <div>
                    <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
                      DIRECT ENVELOPE
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight mb-4">
                      Get In Touch with Thakur Rupendra Singh
                    </h3>
                    <div className="w-12 h-1 bg-[#D4AF37] mb-8" />

                    <p className="text-gray-300 text-sm leading-relaxed mb-8">
                      We respond to all verified emails, text messsages, and digital inquiries within 24 hours. Reach out directly for scheduling express land reviews.
                    </p>

                    <div className="space-y-6">
                      <div className="flex items-start space-x-3.5">
                        <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
                        <div>
                          <span className="text-[10px] text-gray-400 font-mono block uppercase">Principal Consultant</span>
                          <span className="text-base sm:text-lg font-bold text-white font-sans">Thakur Rupendra Singh</span>
                          <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-[#D4AF37] hover:underline font-bold text-sm block mt-0.5">
                            {BUSINESS_INFO.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3.5">
                        <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
                        <div>
                          <span className="text-[10px] text-gray-400 font-mono block uppercase">Gated Office Address</span>
                          <span className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans block max-w-sm">
                            {BUSINESS_INFO.address}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3.5">
                        <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
                        <div>
                          <span className="text-[10px] text-gray-400 font-mono block uppercase">Operating Hours</span>
                          <span className="text-xs sm:text-sm text-slate-200">
                            {BUSINESS_INFO.businessHours} (Monday – Sat)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Trust Stamps */}
                  <div className="pt-8 border-t border-white/5 mt-8 flex items-center space-x-4">
                    <div className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                      ✔ Government Verified
                    </div>
                    <div className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                      🌟 5/5 Rating
                    </div>
                  </div>
                </div>

                {/* Right general contact form */}
                <div id="quick-contact-box" className="p-8 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 shadow-2xl flex flex-col justify-between">
                  <div className="w-full">
                    <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-4">Direct Messaging Interface</h4>
                    
                    {/* Inline small direct email / message option */}
                    <div className="mb-6 rounded-xl bg-orange-400/5 p-4 border border-orange-400/20 text-xs text-orange-200 leading-relaxed">
                      📌 Registering your query feeds the Consultant Portal instantly. Thakur Rupendra Singh and his office monitor inquiries directly.
                    </div>

                    <a
                      href="#inquiries"
                      className="w-full py-4 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs uppercase tracking-widest text-center block"
                    >
                      Fill Registry / Buy Forms Above
                    </a>

                    <div className="text-center my-6 text-slate-300 font-mono text-[10px] uppercase">
                      Or Proceed with WhatsApp
                    </div>

                    <a
                      href={BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest text-center flex items-center justify-center space-x-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Start Chat on WhatsApp Now</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* INTERACTIVE FULL WIDTH GOOGLE MAP AND GPS NAVIGATIONS */}
          <MapSection />

          {/* FOOTER */}
          <footer className="py-16 bg-[#071325] border-t border-white/5 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
                
                {/* Brand Logo column */}
                <div className="md:col-span-4 space-y-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">🏠</span>
                    <span className="text-lg font-extrabold tracking-widest text-white">BEST PROPERTY DEALS</span>
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
                    Premium real estate acquisitions, strategic logistics registries and transparent property deals across Raipur, Chhattisgarh. Guided by principal consultant Thakur Rupendra Singh.
                  </p>
                  <p className="text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
                    Buy • Sell • Rent • Invest
                  </p>
                </div>

                {/* Quick services coordinates */}
                <div className="md:col-span-4">
                  <h4 className="text-[#D4AF37] font-bold font-mono tracking-widest text-xs uppercase mb-4">
                    Property Classes
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                    <li>• Residential Bungalows & Villas VIP Road</li>
                    <li>• Commercial Showrooms Canal Road</li>
                    <li>• Agricultural Lands Dhamtari highway</li>
                    <li>• Industrial Hubs & Warehouses Raipur</li>
                    <li>• Office spaces Kamal Vihar Sector 5</li>
                  </ul>
                </div>

                {/* Directly Contact coordinates */}
                <div className="md:col-span-4 space-y-4">
                  <h4 className="text-[#D4AF37] font-bold font-mono tracking-widest text-xs uppercase mb-4">
                    Registry Office Address
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                    Sector 5, Canal Road, Kamal Vihar, Raipur, Chhattisgarh 492001
                  </p>
                  <div className="text-xs sm:text-sm text-white font-medium">
                    Phone: <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-[#D4AF37] hover:underline font-mono">{BUSINESS_INFO.phone}</a>
                  </div>
                </div>

              </div>

              {/* Bottom Copyright and consultant authentication */}
              <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
                <p className="mb-4 sm:mb-0">
                  © 2026 Best Property Deals. All Rights Reserved.
                </p>
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-mono tracking-wider uppercase text-gray-400">
                    Officially Managed by Thakur Rupendra Singh
                  </span>
                </div>
              </div>

            </div>
          </footer>
        </>
      )}

      {/* FLOAT ACTIONS FOOTERS ROW */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        {/* Scroll back to top */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-[#0B1F3A]/90 backdrop-blur-md border border-[#D4AF37]/50 text-[#D4AF37] hover:text-white hover:bg-[#D4AF37] shadow-xl transition-all"
              title="Back to Top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Dynamic Mobile Prefilled Call Button */}
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="p-3.5 rounded-full bg-[#0B1F3A] text-white border border-[#D4AF37]/50 hover:bg-[#D4AF37] shadow-2xl hover:scale-105 transition-all text-center flex items-center justify-center"
          title="Call Principal Consultant Now"
        >
          <Phone className="w-5 h-5 text-[#D4AF37]" />
        </a>

        {/* Dynamic Mobile WhatsApp overlay */}
        <a
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="p-3.5 rounded-full bg-emerald-600 text-white border border-emerald-400/40 hover:bg-emerald-500 shadow-2xl hover:scale-105 transition-all text-center flex items-center justify-center animate-bounce"
          title="WhatsApp Best Property Deals"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
      </div>

      {/* COMPREHENSIVE PROPERTY DETAIL LIGHTBOX / FORM MODAL */}
      <AnimatePresence>
        {showPropertyDetailModal && selectedProperty && (
          <motion.div
            id="detail-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPropertyDetailModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full rounded-2xl bg-[#0B1F3A] border-2 border-[#D4AF37]/50 overflow-hidden shadow-2xl relative flex flex-col text-slate-100 max-h-[90vh]"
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
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white border border-white/20 hover:border-white transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body Info scrollable */}
              <div className="p-6 overflow-y-auto space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 text-[8px] bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] uppercase tracking-widest font-mono rounded inline-block mb-1.5">
                      {selectedProperty.type}
                    </span>
                    <h3 className="text-xl font-bold text-white leading-tight font-sans">
                      {selectedProperty.name}
                    </h3>
                  </div>
                  <span className="text-xl font-bold text-[#D4AF37] font-mono shrink-0 pl-4">{selectedProperty.price}</span>
                </div>

                <div className="flex items-center space-x-1.5 text-slate-300 text-xs">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span>{selectedProperty.location}</span>
                </div>

                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-sans">
                  {selectedProperty.description}
                </p>

                {/* Features list */}
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-widest text-[#D4AF37] font-bold mb-2">Amenities & Registry Status</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {selectedProperty.features.map((feat, index) => (
                      <div key={index} className="flex items-center space-x-1.5 text-slate-200">
                        <span className="text-emerald-400">✔</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Form quick sync */}
                <div className="pt-4 border-t border-white/5 space-y-3">
                  <h4 className="text-xs uppercase font-mono tracking-widest text-slate-300 font-bold">Fast-track direct consultation</h4>
                  <div className="grid grid-cols-2 gap-3 pb-2">
                    <button
                      onClick={() => {
                        setShowPropertyDetailModal(false);
                        initPropertyWhatsApp(selectedProperty);
                      }}
                      className="py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1 hover:brightness-105 transition-all shrink-0"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp Inquiry</span>
                    </button>

                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="py-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/40 hover:bg-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1 transition-all text-center"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Call Consultant</span>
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
