/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building, User, Phone, MapPin, DollarSign, ArrowRight, 
  Sparkles, CheckCircle, Scale, MessageSquare, Landmark, Layers 
} from 'lucide-react';
import { PropertyType, BuyLead, SellLead, ContactLead } from '../types';
import { WebsiteConfig } from '../defaultConfig';

interface ContactSectionProps {
  config: WebsiteConfig;
}

export default function ContactSection({ config }: ContactSectionProps) {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell' | 'general'>('buy');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Form states - Buy
  const [buyName, setBuyName] = useState('');
  const [buyPhone, setBuyPhone] = useState('');
  const [buyPropType, setBuyPropType] = useState('Residential');
  const [buyLocation, setBuyLocation] = useState('');
  const [buyBudget, setBuyBudget] = useState('₹40L - ₹80L');
  const [buyMessage, setBuyMessage] = useState('');

  // Form states - Sell
  const [sellName, setSellName] = useState('');
  const [sellPhone, setSellPhone] = useState('');
  const [sellMapLink, setSellMapLink] = useState('');
  const [sellPropType, setSellPropType] = useState('Residential');
  const [sellSize, setSellSize] = useState('');
  const [sellFrontage, setSellFrontage] = useState('');
  const [sellDepth, setSellDepth] = useState('');
  const [sellPrice, setSellPrice] = useState('');
  const [sellMessage, setSellMessage] = useState('');

  // Form states - General Contact
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const triggerSuccess = (message: string) => {
    setSuccessMessage(message);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  const handleBuySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyName || !buyPhone) {
      alert('Please enter your Name and Phone number to register your inquiry.');
      return;
    }

    const newLead: BuyLead = {
      id: 'buy-' + Date.now(),
      fullName: buyName,
      phone: buyPhone,
      propertyType: buyPropType,
      preferredLocation: buyLocation,
      budgetRange: buyBudget,
      message: buyMessage,
      createdAt: new Date().toISOString(),
      status: 'new'
    };

    const existing = localStorage.getItem('simnani_estates_buy_leads');
    const list = existing ? JSON.parse(existing) : [];
    list.unshift(newLead);
    localStorage.setItem('simnani_estates_buy_leads', JSON.stringify(list));

    // Clear state
    setBuyName('');
    setBuyPhone('');
    setBuyLocation('');
    setBuyMessage('');

    triggerSuccess(`Thank you ${newLead.fullName}! ${config.consultantName || 'Our consultant'} has received your buying interest and will call you back within 1 hour with matching deals.`);
  };

  const handleSellSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sellName || !sellPhone || !sellPrice) {
      alert('Please fill out Name, Phone and Expected Price to publish your property.');
      return;
    }

    const newLead: SellLead = {
      id: 'sell-' + Date.now(),
      fullName: sellName,
      phone: sellPhone,
      propertyType: sellPropType,
      propertySize: sellSize,
      mapLocationLink: sellMapLink,
      frontage: sellFrontage,
      depth: sellDepth,
      expectedPrice: sellPrice,
      message: sellMessage,
      createdAt: new Date().toISOString(),
      status: 'new'
    };

    const existing = localStorage.getItem('simnani_estates_sell_leads');
    const list = existing ? JSON.parse(existing) : [];
    list.unshift(newLead);
    localStorage.setItem('simnani_estates_sell_leads', JSON.stringify(list));

    // Clear state
    setSellName('');
    setSellPhone('');
    setSellMapLink('');
    setSellSize('');
    setSellFrontage('');
    setSellDepth('');
    setSellPrice('');
    setSellMessage('');

    triggerSuccess(`Grand! Your property registration was registered successfully. ${config.consultantName || 'Our consultant'} will personally contact you regarding marketing options.`);
  };

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone || !contactMessage) {
      alert('Please fill out Name, Phone and Message to submit your query.');
      return;
    }

    const newLead: ContactLead = {
      id: 'contact-' + Date.now(),
      fullName: contactName,
      phone: contactPhone,
      message: contactMessage,
      createdAt: new Date().toISOString(),
      status: 'new'
    };

    const existing = localStorage.getItem('simnani_estates_contact_leads');
    const list = existing ? JSON.parse(existing) : [];
    list.unshift(newLead);
    localStorage.setItem('simnani_estates_contact_leads', JSON.stringify(list));

    // Clear state
    setContactName('');
    setContactPhone('');
    setContactMessage('');

    triggerSuccess(`Perfect! Your consultation query is sent securely to ${config.consultantName || 'our consultant'}. We look forward to talking to you.`);
  };

  return (
    <section id="inquiries" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#071325] to-[#0B1F3A]">
      <div className="absolute top-1/2 left-0 right-0 h-[300px] bg-gradient-to-tr from-[#D4AF37]/5 to-transparent blur-3xl pointer-events-none" />

      {/* SUCCESS POPUP DIALOG */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              layout
              className="max-w-md w-full p-8 rounded-2xl bg-gradient-to-b from-[#0B1F3A] to-[#071325] border-2 border-[#D4AF37] text-center shadow-[0_0_50px_rgba(212,175,55,0.25)] relative"
            >
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/50 flex items-center justify-center mx-auto mb-5 text-[#D4AF37]">
                <CheckCircle className="w-8 h-8 animate-bounce" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Inquiry Registered!</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-sans">
                {successMessage}
              </p>
              <div className="border-t border-white/10 pt-5 mt-2 flex flex-col gap-3">
                <a
                  href={`tel:${config?.phoneRaw || '+917869829723'}`}
                  className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-colors uppercase tracking-wider"
                >
                  Or Call Directly Now
                </a>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="w-full py-3 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#0B1F3A] font-bold text-xs uppercase tracking-widest font-mono"
                >
                  Excellent, Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4AF37] font-semibold text-xs tracking-[0.3em] uppercase block mb-3 font-mono">
            Transaction Registration
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-white mb-4">
            Register Your Real Estate Intent
          </h2>
          <div className="w-20 h-[3px] bg-[#D4AF37] mx-auto mb-6" />
          <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
            Whether you want to acquire an exclusive penthouse, list prime agricultural acreage, or lease robust manufacturing yards in Raipur, register your requirements and our family office will finalize the transaction for you.
          </p>
        </div>

        {/* Tab Switching Menu */}
        <div className="max-w-4xl mx-auto">
          <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl mb-8">
            <button
              onClick={() => setActiveTab('buy')}
              className={`flex-1 py-4 px-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1 sm:space-x-2 ${
                activeTab === 'buy' 
                  ? 'bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#0B1F3A] shadow-lg shadow-[#D4AF37]/15' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Landmark className="w-4 h-4 shrink-0" />
              <span>I Want To Buy</span>
            </button>
            <button
              onClick={() => setActiveTab('sell')}
              className={`flex-1 py-4 px-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1 sm:space-x-2 ${
                activeTab === 'sell' 
                  ? 'bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#0B1F3A] shadow-lg shadow-[#D4AF37]/15' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Scale className="w-4 h-4 shrink-0" />
              <span>I Want To Sell</span>
            </button>
            <button
              onClick={() => setActiveTab('general')}
              className={`flex-1 py-4 px-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1 sm:space-x-2 ${
                activeTab === 'general' 
                  ? 'bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#0B1F3A] shadow-lg shadow-[#D4AF37]/15' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Quick Query</span>
            </button>
          </div>

          {/* Tab content area */}
          <div className="bg-gradient-to-b from-white/10 to-white/5 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
            
            {/* 1. I WANT TO BUY FORM */}
            <AnimatePresence mode="wait">
              {activeTab === 'buy' && (
                <motion.form
                  key="buy-form"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleBuySubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Your Full Name <span className="text-[#D4AF37]">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rajesh Kumar"
                          value={buyName}
                          onChange={(e) => setBuyName(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Your Phone Number <span className="text-[#D4AF37]">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                          <Phone className="w-4 h-4" />
                        </span>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={buyPhone}
                          onChange={(e) => setBuyPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Desired Property Type
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                          <Building className="w-4 h-4" />
                        </span>
                        <select
                          value={buyPropType}
                          onChange={(e) => setBuyPropType(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none"
                        >
                          <option value="Residential">Residential (Villa, Plaza, Plot)</option>
                          <option value="Commercial">Commercial (Office, Showroom)</option>
                          <option value="Agricultural">Agricultural (Farm Land, Agro Plots)</option>
                          <option value="Industrial">Industrial (Shed, Warehouse)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Preferred Location in Raipur
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                          <MapPin className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          placeholder="e.g. VIP Road, Kamal Vihar, Shankar Nagar"
                          value={buyLocation}
                          onChange={(e) => setBuyLocation(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                      Budget Investment Bracket
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {['Under ₹40 Lakhs', '₹40L - ₹80 Lakhs', '₹80L - ₹1.5 Crore', 'Above ₹1.5 Crore'].map((budget) => (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setBuyBudget(budget)}
                          className={`py-3 px-3 rounded-lg border text-xs font-bold transition-all ${
                            buyBudget === budget
                              ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#D4AF37]'
                              : 'bg-[#0B1F3A] border-white/10 text-slate-300 hover:border-slate-500'
                          }`}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                      Consultant Message (Special requirements, features)
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Write any particular dimension requests, face directions, or registration timelines..."
                      value={buyMessage}
                      onChange={(e) => setBuyMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] hover:from-[#D4AF37] hover:to-amber-400 text-[#0B1F3A] font-bold text-sm uppercase tracking-wider hover:opacity-95 transition-all shadow-lg shadow-[#D4AF37]/15 flex items-center justify-center space-x-2"
                  >
                    <span>Register Buy Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.form>
              )}

              {/* 2. I WANT TO SELL FORM */}
              {activeTab === 'sell' && (
                <motion.form
                  key="sell-form"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSellSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Full Name <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Imran Ali"
                        value={sellName}
                        onChange={(e) => setSellName(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Phone Number <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 78698 29723"
                        value={sellPhone}
                        onChange={(e) => setSellPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Google Map Location Link
                      </label>
                      <input
                        type="url"
                        placeholder="e.g. https://maps.app.goo.gl/..."
                        value={sellMapLink}
                        onChange={(e) => setSellMapLink(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors text-xs font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Property Type
                      </label>
                      <select
                        value={sellPropType}
                        onChange={(e) => setSellPropType(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0B1F3A] border border-[#DEE2E6]/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                      >
                        <option value="Residential">Residential Plot/House</option>
                        <option value="Commercial">Commercial Shop/Office</option>
                        <option value="Agricultural">Agricultural Land</option>
                        <option value="Industrial">Industrial Warehouse</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Property Dimensions (e.g. Acre, Sq.Ft)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2400 sq.ft. or 1.5 Acre"
                        value={sellSize}
                        onChange={(e) => setSellSize(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Expected Pricing <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. ₹95 Lakhs"
                        value={sellPrice}
                        onChange={(e) => setSellPrice(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Frontage (ft wide facing street)
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 text-xs font-mono font-bold uppercase">
                          FT
                        </span>
                        <input
                          type="text"
                          placeholder="e.g. 40 Ft wide layout frontage"
                          value={sellFrontage}
                          onChange={(e) => setSellFrontage(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Depth (ft from street)
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 text-xs font-mono font-bold uppercase">
                          FT
                        </span>
                        <input
                          type="text"
                          placeholder="e.g. 60 Ft deep boundary"
                          value={sellDepth}
                          onChange={(e) => setSellDepth(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                      Message / Notes (Zoning, nearby landmarks, clear records status)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Gated society back yard, boundary wall constructed, verified Registry papers in hand..."
                      value={sellMessage}
                      onChange={(e) => setSellMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] hover:from-[#D4AF37] hover:to-amber-400 text-[#0B1F3A] font-bold text-sm uppercase tracking-wider hover:opacity-95 transition-all shadow-lg shadow-[#D4AF37]/15 flex items-center justify-center space-x-2"
                  >
                    <span>Register Sell Listing</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.form>
              )}

              {/* 3. QUICK QUERY FORM */}
              {activeTab === 'general' && (
                <motion.form
                  key="general-form"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleGeneralSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Your Full Name <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sandeep Sharma"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                        Phone Number <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 99999 88888"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                      Your Messsage
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Ask your question here, e.g., 'Looking to buy industrial land on Raipur Highway, please arrange call...'"
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0B1F3A] border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] hover:from-[#D4AF37] hover:to-amber-400 text-[#0B1F3A] font-bold text-sm uppercase tracking-wider hover:opacity-95 transition-all shadow-lg shadow-[#D4AF37]/15 flex items-center justify-center space-x-2"
                  >
                    <span>Send Message to Consultant</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
}
