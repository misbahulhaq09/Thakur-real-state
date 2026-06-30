/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageSquare, Shield, Lock, LogOut } from 'lucide-react';
import { WebsiteConfig } from '../defaultConfig';

interface NavbarProps {
  onAdminToggle: () => void;
  isAdminMode: boolean;
  config: WebsiteConfig;
}

export default function Navbar({ onAdminToggle, isAdminMode, config }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Featured Listings', href: '#featured' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Submit Inquiry', href: '#inquiries' },
    { name: 'Client Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    if (isAdminMode) {
      // Exit admin mode if clicking standard navigation links
      onAdminToggle();
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B1F3A]/95 backdrop-blur-md shadow-lg border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="flex items-center space-x-2 group shrink-0"
          >
            <div className="relative p-1.5 rounded-xl bg-gradient-to-b from-[#D4AF37]/20 to-transparent border border-[#D4AF37]/30 group-hover:border-[#D4AF37] transition-all">
              {config.logoUrl ? (
                <img 
                  src={config.logoUrl} 
                  alt="Company Logo" 
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 object-contain rounded-md" 
                />
              ) : (
                <span className="text-xl">{config.logoIcon || '🏠'}</span>
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold tracking-wider text-white font-sans group-hover:text-[#D4AF37] transition-colors leading-tight">
                {config.logoText}
              </span>
              <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] leading-none uppercase">
                Property Consultancy • {config.operatingArea || 'Raipur'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="px-3 py-1.5 text-xs text-slate-200 hover:text-[#D4AF37] font-medium tracking-wide transition-colors uppercase"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Core Action Call / Consultant Login */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Consultant Admin Toggle */}
            <button
              onClick={onAdminToggle}
              title={isAdminMode ? "Exit Consultant Portal" : "Consultant Workspace Login"}
              className={`p-2 rounded-lg border transition-all duration-300 ${
                isAdminMode
                  ? 'bg-amber-500/10 hover:bg-amber-500/20 text-[#D4AF37] border-amber-500/40'
                  : 'bg-white/5 hover:bg-[#D4AF37]/10 text-slate-300 hover:text-[#D4AF37] border-white/10 hover:border-[#D4AF37]/40'
              }`}
            >
              {isAdminMode ? <LogOut className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </button>

            {/* Phone Call */}
            <a
              href={`tel:${config.phoneRaw}`}
              className="px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-all flex items-center space-x-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Call Consultant</span>
            </a>

            {/* WhatsApp Contact */}
            <a
              href={`https://wa.me/${config.phoneRaw.replace(/\D/g, '')}?text=${encodeURIComponent(config.whatsappText)}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-[#D4AF37] hover:from-[#D4AF37] hover:to-amber-400 text-xs font-bold text-[#0B1F3A] hover:scale-[1.03] transition-all shadow-md shadow-[#D4AF37]/10 flex items-center space-x-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5 animate-pulse" />
              <span>WhatsApp Now</span>
            </a>
          </div>

          {/* Quick Admin Portal Button for Very Mobile screens */}
          <div className="flex sm:hidden items-center space-x-1">
            <button
              onClick={onAdminToggle}
              className={`p-1.5 rounded-lg border transition-colors ${
                isAdminMode
                  ? 'bg-amber-500/10 text-[#D4AF37] border-amber-500/40'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              <Lock className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex lg:hidden items-center ml-2">
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:text-[#D4AF37] transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#071325]/98 border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2 max-h-[85vh] overflow-y-auto">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.href)}
                  className="block w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:text-[#D4AF37] hover:bg-white/5 rounded-lg tracking-wide uppercase transition-all"
                >
                  {link.name}
                </button>
              ))}

              <div className="border-t border-white/5 pt-4 mt-2 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${config.phoneRaw}`}
                  className="flex items-center justify-center space-x-2 p-3 text-xs font-semibold rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/${config.phoneRaw.replace(/\D/g, '')}?text=${encodeURIComponent(config.whatsappText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-2 p-3 text-xs font-bold rounded-lg bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#0B1F3A] shadow-md transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                onClick={() => {
                  setIsOpen(false);
                  onAdminToggle();
                }}
                className="w-full mt-2 py-3 px-4 text-xs font-bold rounded-lg bg-slate-800 text-slate-200 flex items-center justify-center space-x-2 border border-slate-700/60"
              >
                <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{isAdminMode ? "Exit Administrative Portal" : "Consultant Workspace Login"}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
