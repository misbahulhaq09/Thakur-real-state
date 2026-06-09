/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, CheckCircle, Trash2, Phone, MessageSquare, MapPin, 
  Calendar, DollarSign, Search, Users, Shield, RefreshCw, X, Eye, 
  ArrowUpRight, Sparkles 
} from 'lucide-react';
import { BuyLead, SellLead, ContactLead } from '../types';

interface AdminDashboardProps {
  onClose: () => void;
}

export default function AdminDashboard({ onClose }: AdminDashboardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  
  const [buyLeads, setBuyLeads] = useState<BuyLead[]>([]);
  const [sellLeads, setSellLeads] = useState<SellLead[]>([]);
  const [contactLeads, setContactLeads] = useState<ContactLead[]>([]);
  
  const [activeTab, setActiveTab] = useState<'buy' | 'sell' | 'contact'>('buy');
  const [searchTerm, setSearchTerm] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load leads from localStorage
  useEffect(() => {
    const storedBuy = localStorage.getItem('best_property_deals_buy_leads');
    const storedSell = localStorage.getItem('best_property_deals_sell_leads');
    const storedContact = localStorage.getItem('best_property_deals_contact_leads');

    setBuyLeads(storedBuy ? JSON.parse(storedBuy) : []);
    setSellLeads(storedSell ? JSON.parse(storedSell) : []);
    setContactLeads(storedContact ? JSON.parse(storedContact) : []);
  }, [isAuthenticated]);

  // Auth unlock
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'singh75999' || passcode.toLowerCase() === 'admin') {
      setIsAuthenticated(true);
      setPasscodeError('');
    } else {
      setPasscodeError('Invalid Consultant Access Key. Hint: Use "singh75999" or "admin" to demo.');
    }
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Status updates
  const markAsContacted = (id: string, category: 'buy' | 'sell' | 'contact') => {
    if (category === 'buy') {
      const updated = buyLeads.map(lead => lead.id === id ? { ...lead, status: 'contacted' as const } : lead);
      setBuyLeads(updated);
      localStorage.setItem('best_property_deals_buy_leads', JSON.stringify(updated));
    } else if (category === 'sell') {
      const updated = sellLeads.map(lead => lead.id === id ? { ...lead, status: 'contacted' as const } : lead);
      setSellLeads(updated);
      localStorage.setItem('best_property_deals_sell_leads', JSON.stringify(updated));
    } else {
      const updated = contactLeads.map(lead => lead.id === id ? { ...lead, status: 'contacted' as const } : lead);
      setContactLeads(updated);
      localStorage.setItem('best_property_deals_contact_leads', JSON.stringify(updated));
    }
    triggerToast('Lead status updated to "Contacted"');
  };

  // Deletions
  const deleteLead = (id: string, category: 'buy' | 'sell' | 'contact') => {
    if (!window.confirm('Are you sure you want to permanently delete this lead from the database?')) return;
    
    if (category === 'buy') {
      const updated = buyLeads.filter(lead => lead.id !== id);
      setBuyLeads(updated);
      localStorage.setItem('best_property_deals_buy_leads', JSON.stringify(updated));
    } else if (category === 'sell') {
      const updated = sellLeads.filter(lead => lead.id !== id);
      setSellLeads(updated);
      localStorage.setItem('best_property_deals_sell_leads', JSON.stringify(updated));
    } else {
      const updated = contactLeads.filter(lead => lead.id !== id);
      setContactLeads(updated);
      localStorage.setItem('best_property_deals_contact_leads', JSON.stringify(updated));
    }
    triggerToast('Lead permanently deleted');
  };

  // Generate premade WhatsApp client response link
  const makeWhatsAppFollowUp = (name: string, phone: string, requirements: string) => {
    let rawPhone = phone.replace(/\D/g, '');
    if (!rawPhone.startsWith('91') && rawPhone.length === 10) {
      rawPhone = '91' + rawPhone;
    }
    const msg = `Namaste ${name}, I am Thakur Rupendra Singh from Best Property Deals. I saw your interest registered on our online portal regarding: ${requirements}. Let's schedule a site-visit or discussion call. At what time are you available?`;
    return `https://wa.me/${rawPhone}?text=${encodeURIComponent(msg)}`;
  };

  // Filters
  const filteredBuy = buyLeads.filter(l => 
    l.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.phone.includes(searchTerm) || 
    l.preferredLocation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSell = sellLeads.filter(l => 
    l.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.phone.includes(searchTerm) || 
    l.propertyType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredContact = contactLeads.filter(l => 
    l.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.phone.includes(searchTerm) || 
    l.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="admin-portal-overlay" className="min-h-screen bg-[#071325] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-55 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 border border-emerald-400/30 text-white shadow-xl flex items-center space-x-2 text-sm font-semibold font-sans uppercase tracking-wider"
          >
            <CheckCircle className="w-4 h-4 animate-bounce" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 border-b border-white/5 pb-6">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center space-x-2 text-[#D4AF37] mb-1 font-mono tracking-widest text-xs uppercase font-bold">
              <Shield className="w-4 h-4" />
              <span>Secure Administrative Panel</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight bg-gradient-to-r from-white via-slate-200 to-amber-200 bg-clip-text text-transparent">
              Consultant Workspace
            </h1>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 text-xs font-bold uppercase tracking-wider hover:text-[#D4AF37] transition-all flex items-center space-x-2 self-start md:self-auto"
          >
            <X className="w-4 h-4" />
            <span>Return to Website</span>
          </button>
        </div>

        {/* AUTH REQUIREMENT SCREEN */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto my-12 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl relative">
            <div className="absolute top-0 right-0 p-3">
              <Sparkles className="w-5 h-5 text-[#D4AF37]/30" />
            </div>
            
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-4 text-[#D4AF37]">
                <Lock className="w-6 h-6 animate-pulse" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Thakur Rupendra Singh Access</h2>
              <p className="text-xs text-slate-300">
                Please enter the Consultant Access PIN to view buyer and seller client leads registered in Raipur.
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  Access Key
                </label>
                <input
                  type="password"
                  placeholder="Enter Passcode..."
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B1F3A] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] text-center tracking-widest font-mono transition-all"
                  autoFocus
                />
              </div>

              {passcodeError && (
                <p className="text-xs text-amber-400 bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20 text-center font-medium leading-relaxed">
                  {passcodeError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#0B1F3A] font-bold text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all font-sans"
              >
                Unlock Workspace
              </button>
            </form>

            <div className="mt-8 border-t border-white/5 pt-4 text-center">
              <p className="text-[10px] text-gray-400 uppercase leading-relaxed tracking-wider">
                Authorized Use Only • Best Property Deals Raipur
              </p>
            </div>
          </div>
        ) : (
          /* MAIN STATS & LEADS DISPLAY */
          <div className="space-y-8">
            
            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-6 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl shadow-md">
                <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest">Buy Inquiries</span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-4xl font-extrabold text-[#D4AF37] font-mono">{buyLeads.length}</span>
                  <span className="text-xs text-slate-300 font-sans">leads submitted</span>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl shadow-md">
                <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest">Sell Registries</span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-4xl font-extrabold text-[#D4AF37] font-mono">{sellLeads.length}</span>
                  <span className="text-xs text-slate-300 font-sans">properties listed</span>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl shadow-md">
                <span className="text-[10px] font-bold font-mono text-gray-400 uppercase tracking-widest">General Messages</span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-4xl font-extrabold text-[#D4AF37] font-mono">{contactLeads.length}</span>
                  <span className="text-xs text-slate-300 font-sans">direct inquiries</span>
                </div>
              </div>
            </div>

            {/* Inquiries Control Panel */}
            <div className="bg-gradient-to-b from-white/5 to-white/0 border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl">
              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">
                
                {/* Tabs */}
                <div className="flex p-1 bg-[#0B1F3A] border border-white/5 rounded-xl self-start">
                  <button
                    onClick={() => setActiveTab('buy')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                      activeTab === 'buy' 
                        ? 'bg-[#D4AF37] text-[#0B1F3A]' 
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Buy Requests ({filteredBuy.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('sell')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                      activeTab === 'sell' 
                        ? 'bg-[#D4AF37] text-[#0B1F3A]' 
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Sell Requests ({filteredSell.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('contact')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                      activeTab === 'contact' 
                        ? 'bg-[#D4AF37] text-[#0B1F3A]' 
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    General Contact ({filteredContact.length})
                  </button>
                </div>

                {/* Filter and Search Bar */}
                <div className="relative flex-1 max-w-md w-full">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search client name, phone or requirements..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#0B1F3A]/80 border border-white/10 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                  {searchTerm && (
                    <button 
                      onClick={() => setSearchTerm('')} 
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

              </div>

              {/* Leads List rendering */}
              <div className="space-y-4">
                
                {/* 1. BUY LEADS */}
                {activeTab === 'buy' && (
                  filteredBuy.length === 0 ? (
                    <div className="text-center py-12 border border-dashed border-white/5 rounded-xl">
                      <Users className="w-8 h-8 mx-auto text-slate-500 mb-2" />
                      <p className="text-xs text-gray-400">No matching buyer inquiries found in cache.</p>
                    </div>
                  ) : (
                    filteredBuy.map((lead) => (
                      <div 
                        key={lead.id} 
                        className={`p-5 rounded-xl border transition-all ${
                          lead.status === 'new' 
                            ? 'bg-amber-500/5 border-[#D4AF37]/35 shadow-[0_0_15px_rgba(212,175,55,0.03)]' 
                            : 'bg-white/5 border-white/10'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                          <div>
                            <div className="flex items-center space-x-2">
                              <h3 className="text-base font-bold text-white">{lead.fullName}</h3>
                              {lead.status === 'new' && (
                                <span className="px-2 py-0.5 text-[8px] font-black uppercase tracking-wider bg-[#D4AF37] text-[#0B1F3A] rounded">
                                  NEW LEAD
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-amber-200 mt-0.5 font-sans flex items-center gap-1.5 font-semibold">
                              <Phone className="w-3 h-3 text-emerald-400 inline" />
                              <span>{lead.phone}</span>
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-2 self-start text-[11px] text-gray-400">
                            <Calendar className="w-3 h-3 inline" />
                            <span>{new Date(lead.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>

                        {/* Specs Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white/5 p-3 rounded-lg border border-white/5 mb-3.5">
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Property Category</span>
                            <span className="text-xs text-white font-medium">{lead.propertyType}</span>
                          </div>
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Preferred Area</span>
                            <span className="text-xs text-[#D4AF37] font-medium flex items-center gap-1">
                              <MapPin className="w-3 h-3 inline" />
                              {lead.preferredLocation}
                            </span>
                          </div>
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Budget Capitalizer</span>
                            <span className="text-xs text-white font-medium font-mono">{lead.budgetRange}</span>
                          </div>
                        </div>

                        {lead.message && (
                          <div className="text-xs text-slate-300 leading-relaxed bg-[#071325]/50 p-2.5 rounded border border-white/5 mb-4">
                            <span className="text-[9px] font-bold text-slate-400 block mb-0.5 uppercase">Premium Message</span>
                            {lead.message}
                          </div>
                        )}

                        <div className="flex items-center justify-between border-t border-white/5 pt-3.5">
                          <span className="text-[10px] text-gray-500 uppercase font-mono tracking-wider">
                            Status: <span className={lead.status === 'new' ? 'text-amber-400' : 'text-emerald-400'}>{lead.status}</span>
                          </span>
                          
                          <div className="flex items-center space-x-2">
                            {lead.status === 'new' && (
                              <button
                                onClick={() => markAsContacted(lead.id, 'buy')}
                                className="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider transition-colors"
                              >
                                Mark contacted
                              </button>
                            )}

                            <a
                              href={`tel:${lead.phone}`}
                              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                              title="Call Client"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>

                            <a
                              href={makeWhatsAppFollowUp(lead.fullName, lead.phone, `buying properties of type "${lead.propertyType}" in preferred area "${lead.preferredLocation}" with budget "${lead.budgetRange}"`)}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => { if (lead.status === 'new') markAsContacted(lead.id, 'buy'); }}
                              className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 transition-all"
                              title="WhatsApp Client"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </a>

                            <button
                              onClick={() => deleteLead(lead.id, 'buy')}
                              className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/20 transition-all"
                              title="Delete inquiry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                      </div>
                    ))
                  )
                )}

                {/* 2. SELL LEADS */}
                {activeTab === 'sell' && (
                  filteredSell.length === 0 ? (
                    <div className="text-center py-12 border border-dashed border-white/5 rounded-xl">
                      <Users className="w-8 h-8 mx-auto text-slate-500 mb-2" />
                      <p className="text-xs text-gray-400">No matching seller listings registered in cache.</p>
                    </div>
                  ) : (
                    filteredSell.map((lead) => (
                      <div 
                        key={lead.id} 
                        className={`p-5 rounded-xl border transition-all ${
                          lead.status === 'new' 
                            ? 'bg-amber-500/5 border-[#D4AF37]/35 shadow-[0_0_15px_rgba(212,175,55,0.03)]' 
                            : 'bg-white/5 border-white/10'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                          <div>
                            <div className="flex items-center space-x-2">
                              <h3 className="text-base font-bold text-white">{lead.fullName}</h3>
                              {lead.status === 'new' && (
                                <span className="px-2 py-0.5 text-[8px] font-black uppercase tracking-wider bg-[#D4AF37] text-[#0B1F3A] rounded">
                                  NEW REGISTRY
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-amber-200 mt-0.5 font-sans flex items-center gap-1.5 font-semibold">
                              <Phone className="w-3 h-3 text-emerald-400" />
                              <span>{lead.phone}</span>
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-2 self-start text-[11px] text-gray-400">
                            <Calendar className="w-3 h-3 inline" />
                            <span>{new Date(lead.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>

                        {/* Property dimensions grid */}
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 bg-white/5 p-3 rounded-lg border border-white/5 mb-3.5">
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Type</span>
                            <span className="text-xs text-white font-medium text-amber-100">{lead.propertyType}</span>
                          </div>
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Total Size</span>
                            <span className="text-xs text-white font-medium">{lead.propertySize}</span>
                          </div>
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Frontage</span>
                            <span className="text-xs text-white font-medium">{lead.frontage || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Depth</span>
                            <span className="text-xs text-white font-medium">{lead.depth || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Expected Price</span>
                            <span className="text-xs text-[#D4AF37] font-bold text-right font-mono">{lead.expectedPrice}</span>
                          </div>
                        </div>

                        {/* Location and Message */}
                        <div className="flex flex-col gap-2 mb-4">
                          {lead.mapLocationLink && (
                            <div className="flex items-center space-x-1 px-3 py-2 bg-slate-900 border border-slate-700/60 rounded-lg text-xs leading-none">
                              <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                              <span className="text-gray-400 text-[10px] uppercase font-mono mr-1">Google Maps:</span>
                              <a 
                                href={lead.mapLocationLink} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="text-[#D4AF37] font-medium inline-block hover:underline truncate max-w-sm flex items-center space-x-1"
                              >
                                <span>{lead.mapLocationLink}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </a>
                            </div>
                          )}

                          {lead.message && (
                            <div className="text-xs text-slate-300 leading-relaxed bg-[#071325]/50 p-2.5 rounded border border-white/5">
                              <span className="text-[9px] font-bold text-slate-400 block mb-0.5 uppercase">Details / Description</span>
                              {lead.message}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between border-t border-white/5 pt-3.5">
                          <span className="text-[10px] text-gray-500 uppercase font-mono tracking-wider">
                            Status: <span className={lead.status === 'new' ? 'text-amber-400' : 'text-emerald-400'}>{lead.status}</span>
                          </span>
                          
                          <div className="flex items-center space-x-2">
                            {lead.status === 'new' && (
                              <button
                                onClick={() => markAsContacted(lead.id, 'sell')}
                                className="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider transition-colors"
                              >
                                Mark contacted
                              </button>
                            )}

                            <a
                              href={`tel:${lead.phone}`}
                              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                              title="Call Seller"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>

                            <a
                              href={makeWhatsAppFollowUp(lead.fullName, lead.phone, `selling your "${lead.propertyType}" of dimensions "${lead.propertySize}" at Naya Raipur/Kamal Vihar, with expectations of "${lead.expectedPrice}"`)}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => { if (lead.status === 'new') markAsContacted(lead.id, 'sell'); }}
                              className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 transition-all"
                              title="WhatsApp Seller"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </a>

                            <button
                              onClick={() => deleteLead(lead.id, 'sell')}
                              className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/20 transition-all"
                              title="Delete registry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                      </div>
                    ))
                  )
                )}

                {/* 3. CONTACT LEADS */}
                {activeTab === 'contact' && (
                  filteredContact.length === 0 ? (
                    <div className="text-center py-12 border border-dashed border-white/5 rounded-xl">
                      <Users className="w-8 h-8 mx-auto text-slate-500 mb-2" />
                      <p className="text-xs text-gray-400">No matching contact messages registered in cache.</p>
                    </div>
                  ) : (
                    filteredContact.map((lead) => (
                      <div 
                        key={lead.id} 
                        className={`p-5 rounded-xl border transition-all ${
                          lead.status === 'new' 
                            ? 'bg-amber-500/5 border-[#D4AF37]/35 shadow-[0_0_15px_rgba(212,175,55,0.03)]' 
                            : 'bg-white/5 border-white/10'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                          <div>
                            <div className="flex items-center space-x-2">
                              <h3 className="text-base font-bold text-white">{lead.fullName}</h3>
                              {lead.status === 'new' && (
                                <span className="px-2 py-0.5 text-[8px] font-black uppercase tracking-wider bg-[#D4AF37] text-[#0B1F3A] rounded">
                                  NEW MSG
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-amber-200 mt-0.5 font-sans flex items-center gap-1.5 font-semibold">
                              <Phone className="w-3 h-3 text-emerald-400" />
                              <span>{lead.phone}</span>
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-2 self-start text-[11px] text-gray-400">
                            <Calendar className="w-3 h-3 inline" />
                            <span>{new Date(lead.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>

                        <div className="text-xs text-slate-300 leading-relaxed bg-[#071325]/50 p-3 rounded-lg border border-white/5 mb-4">
                          <span className="text-[9px] font-bold text-slate-400 block mb-0.5 uppercase">General Inquiry Message</span>
                          {lead.message}
                        </div>

                        <div className="flex items-center justify-between border-t border-white/5 pt-3.5">
                          <span className="text-[10px] text-gray-500 uppercase font-mono tracking-wider">
                            Status: <span className={lead.status === 'new' ? 'text-amber-400' : 'text-emerald-400'}>{lead.status}</span>
                          </span>
                          
                          <div className="flex items-center space-x-2">
                            {lead.status === 'new' && (
                              <button
                                onClick={() => markAsContacted(lead.id, 'contact')}
                                className="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider transition-colors"
                              >
                                Mark contacted
                              </button>
                            )}

                            <a
                              href={`tel:${lead.phone}`}
                              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                              title="Call Client"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>

                            <a
                              href={makeWhatsAppFollowUp(lead.fullName, lead.phone, `your general inquiry message sent on our consulting website: "${lead.message.substring(0, 45)}..."`)}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => { if (lead.status === 'new') markAsContacted(lead.id, 'contact'); }}
                              className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 transition-all"
                              title="WhatsApp client"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </a>

                            <button
                              onClick={() => deleteLead(lead.id, 'contact')}
                              className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/20 transition-all"
                              title="Delete message"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                      </div>
                    ))
                  )
                )}

              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
