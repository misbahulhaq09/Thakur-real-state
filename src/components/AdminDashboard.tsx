/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, CheckCircle, Trash2, Phone, MessageSquare, MapPin, 
  Calendar, DollarSign, Search, Users, Shield, RefreshCw, X, Eye, 
  Plus, Edit, Save, Upload, Image as ImageIcon, Settings, Star, 
  Layers, Globe, Sparkles, Sliders, Check, HelpCircle
} from 'lucide-react';
import { WebsiteConfig } from '../defaultConfig';
import { Property, PropertyType, Review, BuyLead, SellLead, ContactLead } from '../types';

interface AdminDashboardProps {
  config: WebsiteConfig;
  onConfigChange: (updated: WebsiteConfig) => void;
  onClose: () => void;
}

type CmsTab = 'leads' | 'content' | 'properties' | 'hero' | 'gallery' | 'reviews' | 'seomap';

export default function AdminDashboard({ config, onConfigChange, onClose }: AdminDashboardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  
  // Tab control
  const [activeTab, setActiveTab] = useState<CmsTab>('leads');
  const [leadsSubTab, setLeadsSubTab] = useState<'buy' | 'sell' | 'contact'>('buy');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Real time copy of website configuration
  const [draftConfig, setDraftConfig] = useState<WebsiteConfig>({ ...config });
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // States for properties editing & creation modal
  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Partial<Property> | null>(null);
  
  // States for reviews editing & creation modal
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [editingReview, setEditingReview] = useState<Partial<Review> | null>(null);

  // Lead management local copies
  const [buyLeads, setBuyLeads] = useState<BuyLead[]>([]);
  const [sellLeads, setSellLeads] = useState<SellLead[]>([]);
  const [contactLeads, setContactLeads] = useState<ContactLead[]>([]);

  // Trigger temporary toast
  const triggerToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Sync state if config from props modifies
  useEffect(() => {
    setDraftConfig({ ...config });
  }, [config]);

  // Load and refresh leads
  const fetchLeads = () => {
    const storedBuy = localStorage.getItem('simnani_estates_buy_leads');
    const storedSell = localStorage.getItem('simnani_estates_sell_leads');
    const storedContact = localStorage.getItem('simnani_estates_contact_leads');

    setBuyLeads(storedBuy ? JSON.parse(storedBuy) : []);
    setSellLeads(storedSell ? JSON.parse(storedSell) : []);
    setContactLeads(storedContact ? JSON.parse(storedContact) : []);
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads();
    }
  }, [isAuthenticated]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'ali78698' || passcode === 'singh75999' || passcode.toLowerCase() === 'admin') {
      setIsAuthenticated(true);
      setPasscodeError('');
      triggerToast('Administrative Session Authenticated: Welcome Imran Ali');
    } else {
      setPasscodeError('Access Denied. Passcode of Simnani Consultant required. Hint: use "admin" or "ali78698"');
    }
  };

  // Safe publication of dynamic parameters to the rest of the application
  const handlePublishAll = () => {
    onConfigChange({ ...draftConfig });
    triggerToast('SUCCESS: All customized settings & uploads published live to your Raipur property portal!', 'success');
  };

  // Image Helper to convert dynamic administrative file drag-drop to base64
  const processImageFile = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 2 * 1024 * 1024) {
      alert('Selected image exceeds 2MB limit. Please upload web-optimized JPG/PNG under 2MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        callback(reader.result);
        triggerToast('Image processed and converted successfully');
      }
    };
    reader.readAsDataURL(file);
  };

  // Lead status togglers
  const handleMarkLeadContacted = (id: string, table: 'buy' | 'sell' | 'contact', currentStatus: string) => {
    const storageKey = `simnani_estates_${table}_leads`;
    const stored = localStorage.getItem(storageKey);
    if (!stored) return;
    
    let list = JSON.parse(stored);
    const nextStatus = currentStatus === 'new' ? 'contacted' : currentStatus === 'contacted' ? 'deal_closed' : 'new';
    
    list = list.map((item: any) => {
      if (item.id === id) {
        return { ...item, status: nextStatus };
      }
      return item;
    });

    localStorage.setItem(storageKey, JSON.stringify(list));
    fetchLeads();
    triggerToast(`Lead status updated to ${nextStatus.toUpperCase()}`, 'info');
  };

  const handleDeleteLead = (id: string, table: 'buy' | 'sell' | 'contact') => {
    if (!window.confirm('Are you absolutely sure you want to permanently delete this lead detail? This is irreversible.')) return;
    const storageKey = `simnani_estates_${table}_leads`;
    const stored = localStorage.getItem(storageKey);
    if (!stored) return;

    let list = JSON.parse(stored);
    list = list.filter((item: any) => item.id !== id);
    
    localStorage.setItem(storageKey, JSON.stringify(list));
    fetchLeads();
    triggerToast('Inquiry lead record permanently deleted from records archive.');
  };

  // Properties list builder handlers
  const handleSaveProperty = () => {
    if (!editingProperty?.name || !editingProperty?.price || !editingProperty?.location) {
      alert('Property Name, Price and Location attributes are mandatory.');
      return;
    }

    const updatedProperties = [...draftConfig.properties];
    if (editingProperty.id) {
      // Edit mode
      const idx = updatedProperties.findIndex(p => p.id === editingProperty.id);
      if (idx !== -1) {
        updatedProperties[idx] = editingProperty as Property;
      }
    } else {
      // Create mode
      const newProp: Property = {
        ...(editingProperty as Omit<Property, 'id'>),
        id: 'prop-' + Date.now(),
        image: editingProperty.image || 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80',
        featured: editingProperty.featured || false,
        features: editingProperty.features || ['Premium Location', 'Exhaustive Mutative registry'],
        beds: editingProperty.beds || 3,
        baths: editingProperty.baths || 3,
        area: editingProperty.area || '2,400 Sq.Ft.',
        numericPrice: editingProperty.numericPrice || 5000000
      };
      updatedProperties.unshift(newProp);
    }

    setDraftConfig({
      ...draftConfig,
      properties: updatedProperties
    });
    
    setShowPropertyModal(false);
    setEditingProperty(null);
    triggerToast('Properties list modified. Don\'t forget to click "Publish Changes" to save web updates!', 'info');
  };

  const handleDeleteProperty = (id: string) => {
    if (!window.confirm('Are you sure you want to delete this property?')) return;
    const filtered = draftConfig.properties.filter(p => p.id !== id);
    setDraftConfig({ ...draftConfig, properties: filtered });
    triggerToast('Property removed. Click "Publish Changes" to save edits!', 'info');
  };

  const handleTogglePropertyFeature = (feature: string) => {
    if (!editingProperty) return;
    const features = editingProperty.features || [];
    const updatedFeatures = features.includes(feature)
      ? features.filter(f => f !== feature)
      : [...features, feature];
    setEditingProperty({ ...editingProperty, features: updatedFeatures });
  };

  // Review manager handlers
  const handleSaveReview = () => {
    if (!editingReview?.name || !editingReview?.comment) {
      alert('Review author Name and Comment text are required.');
      return;
    }

    const updatedReviews = [...draftConfig.reviews];
    if (editingReview.id) {
      const idx = updatedReviews.findIndex(r => r.id === editingReview.id);
      if (idx !== -1) {
        updatedReviews[idx] = editingReview as Review;
      }
    } else {
      const newReview: Review = {
        ...(editingReview as Omit<Review, 'id'>),
        id: 'r-' + Date.now(),
        location: editingReview.location || 'Raipur',
        rating: editingReview.rating || 5,
        date: new Date().toISOString().split('T')[0]
      };
      updatedReviews.unshift(newReview);
    }

    setDraftConfig({ ...draftConfig, reviews: updatedReviews });
    setShowReviewModal(false);
    setEditingReview(null);
    triggerToast('Client testimonials list modified. Click "Publish Changes" to push live!', 'info');
  };

  const handleDeleteReview = (id: string) => {
    if (!window.confirm('Delete this client review permanently?')) return;
    const filtered = draftConfig.reviews.filter(r => r.id !== id);
    setDraftConfig({ ...draftConfig, reviews: filtered });
    triggerToast('Review removed. Publish to save state.', 'info');
  };

  // Gallery slider asset helpers
  const handleAddGalleryItem = (title: string, category: string, image: string) => {
    if (!title || !image) {
      alert('Please fill out the photograph title and choose/paste an image source.');
      return;
    }

    const newItem = {
      id: 'gal-' + Date.now(),
      category,
      title,
      image
    };

    setDraftConfig({
      ...draftConfig,
      galleryItems: [newItem, ...(draftConfig.galleryItems || [])]
    });
    triggerToast('New photograph added to Gallery. Click "Publish Changes" to display on home page!');
  };

  const handleDeleteGalleryItem = (id: string) => {
    const filtered = draftConfig.galleryItems.filter(g => g.id !== id);
    setDraftConfig({
      ...draftConfig,
      galleryItems: filtered
    });
    triggerToast('Photograph deleted from gallery state.');
  };

  // Helper filter for leads list
  const filterLeads = (list: any[]) => {
    if (!searchQuery) return list;
    const query = searchQuery.toLowerCase();
    return list.filter(item => 
      (item.fullName || '').toLowerCase().includes(query) ||
      (item.phone || '').toLowerCase().includes(query) ||
      (item.message || '').toLowerCase().includes(query) ||
      (item.preferredLocation || '').toLowerCase().includes(query) ||
      (item.propertyType || '').toLowerCase().includes(query)
    );
  };

  // Authentication Lock Screen
  if (!isAuthenticated) {
    return (
      <div className="pt-28 pb-16 min-h-screen flex items-center justify-center bg-[#071325] px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-[#0B1F3A]/90 p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col items-center text-center">
            <div className="p-4 bg-gradient-to-b from-amber-500/20 to-transparent border border-[#D4AF37]/45 rounded-2xl mb-5 text-[#D4AF37]">
              <Shield className="w-10 h-10 animate-pulse" />
            </div>
            
            <h2 className="text-2xl font-extrabold font-sans text-white tracking-tight mb-2">
              Consultant Access Portal
            </h2>
            <p className="text-xs text-gray-400 font-mono tracking-wide uppercase mb-6">
              SIMNANI ESTATES • CONTROL CENTRE
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">
                Consultant Security Key
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="Enter administrator passcode"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#071325]/80 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37] transition-all"
                />
                <Lock className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
              </div>
              {passcodeError && (
                <p className="text-rose-400 text-xs mt-2 leading-relaxed">
                  {passcodeError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] hover:from-[#D4AF37] hover:to-amber-400 text-[#0B1F3A] font-bold text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-[#D4AF37]/15"
            >
              Unlock Terminal Workspace
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <span className="text-[10px] font-mono text-gray-500 tracking-wide uppercase">
              Demonstrator Passcodes: <strong className="text-amber-500/80">admin</strong> or <strong className="text-amber-500/80">ali78698</strong>
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#071325]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic CMS Header */}
        <div className="mb-8 rounded-3xl p-6 bg-gradient-to-r from-[#0B1F3A] to-[#122e51] border border-white/10 shadow-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs text-[#D4AF37] font-mono mb-2">
              <Shield className="w-3.5 h-3.5 animate-pulse" />
              <span>LIVE ADMINISTRATIVE PORTAL</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {config.logoText} <span className="text-[#D4AF37] font-light">Interactive CMS</span>
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Supervised under Principal Consultant: <strong>{draftConfig.consultantName}</strong>
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-2.5 shrink-0 self-end md:self-center">
            <button
              onClick={handlePublishAll}
              className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-[#071325] hover:from-teal-400 hover:to-emerald-500 font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/10 transition-all hover:scale-[1.03]"
            >
              <Check className="w-4 h-4" />
              <span>Publish Live Updates</span>
            </button>

            <button
              onClick={onClose}
              className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-all"
            >
              Exit Dashboard
            </button>
          </div>
        </div>

        {/* Dynamic Bento CMS Interface Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Bento Selector Navigation Menu */}
          <div className="col-span-12 lg:col-span-3 space-y-2">
            {[
              { id: 'leads', label: 'Leads & Requests', icon: Users, badge: buyLeads.length + sellLeads.length + contactLeads.length },
              { id: 'content', label: 'Branding & Details', icon: Settings },
              { id: 'properties', label: 'Properties Mgr', icon: Layers, badge: draftConfig.properties.length },
              { id: 'hero', label: 'Hero Slideshow', icon: Sliders },
              { id: 'gallery', label: 'Gallery Photo Mgr', icon: ImageIcon, badge: draftConfig.galleryItems?.length },
              { id: 'reviews', label: 'Client Reviews', icon: Star, badge: draftConfig.reviews.length },
              { id: 'seomap', label: 'SEO & Location Maps', icon: Globe },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as CmsTab)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-500/15 to-[#D4AF37]/5 text-[#D4AF37] border-[#D4AF37]'
                      : 'bg-[#0B1F3A]/40 text-slate-300 hover:text-white hover:bg-[#0B1F3A]/80 border-white/5'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#D4AF37]' : 'text-slate-400'}`} />
                    <span className="text-xs font-semibold uppercase tracking-wider">{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                      isSelected ? 'bg-[#D4AF37] text-[#071325]' : 'bg-white/10 text-slate-300'
                    }`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT: Bento Content Screen */}
          <div className="col-span-12 lg:col-span-9 rounded-3xl border border-white/10 bg-[#0B1F3A]/70 shadow-2xl p-6 sm:p-8 relative min-h-[500px]">
            
            {/* TAB 1: LEADS & REQUESTS MANAGEMENT */}
            {activeTab === 'leads' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-white mb-1 flex items-center space-x-2">
                    <span>Leads, Buyers & Sellers Inbox</span>
                  </h2>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Review and maintain secure buyer requisitions, physical surveys requests, seller listings, and general inquiries submitted by users.
                  </p>
                </div>

                {/* Sub Tab selection */}
                <div className="flex items-center border-b border-white/5 pb-1 gap-4">
                  {[
                    { id: 'buy', label: 'Buyer Registrations', leads: buyLeads },
                    { id: 'sell', label: 'Seller Property Listings', leads: sellLeads },
                    { id: 'contact', label: 'General Consultations', leads: contactLeads }
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => setLeadsSubTab(sub.id as 'buy' | 'sell' | 'contact')}
                      className={`text-xs font-bold font-mono tracking-wide uppercase pb-3 relative transition-all ${
                        leadsSubTab === sub.id ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-slate-200'
                      }`}
                    >
                      {sub.label} ({sub.leads.length})
                      {leadsSubTab === sub.id && (
                        <motion.div layoutId="subtabline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Filter and search */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search leads by name, phone guidelines, message details..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#071325]/70 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                  <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
                </div>

                {/* Lead Items Table representation */}
                <div className="space-y-3">
                  {leadsSubTab === 'buy' && (
                    filterLeads(buyLeads).length === 0 ? (
                      <div className="py-12 text-center text-gray-500 text-xs">No buyer requests found in local records.</div>
                    ) : (
                      filterLeads(buyLeads).map((lead) => (
                        <div key={lead.id} className="bg-[#071325]/50 border border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center flex-wrap gap-2">
                              <h4 className="text-sm font-bold text-white">{lead.fullName}</h4>
                              <span className={`text-[9px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded-full ${
                                lead.status === 'new' 
                                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                                  : lead.status === 'contacted' 
                                  ? 'bg-amber-500/10 text-[#D4AF37] border border-[#D4AF37]/20'
                                  : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              }`}>
                                {lead.status || 'new'}
                              </span>
                            </div>
                            
                            <p className="text-xs text-gray-400 flex items-center space-x-1.5 leading-none">
                              <Calendar className="w-3.5 h-3.5 text-gray-500" />
                              <span>{new Date(lead.createdAt).toLocaleString()}</span>
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs">
                              <div>
                                <span className="text-[10px] text-gray-500 block">Property Category</span>
                                <strong className="text-slate-300 font-sans">{lead.propertyType}</strong>
                              </div>
                              <div>
                                <span className="text-[10px] text-gray-500 block">Preferred Area</span>
                                <strong className="text-slate-300 font-sans">{lead.preferredLocation || 'Anywhere in Raipur'}</strong>
                              </div>
                              <div>
                                <span className="text-[10px] text-gray-500 block">Allocated Budget</span>
                                <strong className="text-[#D4AF37] font-sans">{lead.budgetRange || 'Not Stated'}</strong>
                              </div>
                            </div>

                            {lead.message && (
                              <p className="text-xs text-gray-300 bg-white/5 p-3 rounded-lg border border-white/5 italic">
                                "{lead.message}"
                              </p>
                            )}
                          </div>

                          <div className="flex sm:flex-col items-stretch sm:items-end justify-end gap-2 shrink-0">
                            <button
                              onClick={() => handleMarkLeadContacted(lead.id, 'buy', lead.status || 'new')}
                              className="px-3 py-1.5 text-[10px] font-bold rounded-lg border border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/5 hover:bg-[#D4AF37]/15 transition-all text-center flex items-center justify-center space-x-1"
                            >
                              <span>Update Status</span>
                            </button>
                            <a
                              href={`https://wa.me/${lead.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Jai Johar ${lead.fullName}! I am Imran Ali, Chief Property Consultant of Simnani Estates Raipur. I received your buyer request for *${lead.propertyType}* in *${lead.preferredLocation || 'Raipur'}*. Shall we arrange a site visit?`)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 text-[10px] tracking-wide text-center uppercase font-bold text-emerald-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-lg flex items-center justify-center space-x-1"
                            >
                              <MessageSquare className="w-3 h-3" />
                              <span>WhatsApp</span>
                            </a>
                            <button
                              onClick={() => handleDeleteLead(lead.id, 'buy')}
                              className="p-1.5 text-rose-400 hover:text-white bg-rose-500/5 hover:bg-rose-500/20 border border-rose-500/10 hover:border-rose-500/30 rounded-lg transition-all flex items-center justify-center self-end"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )
                  )}

                  {leadsSubTab === 'sell' && (
                    filterLeads(sellLeads).length === 0 ? (
                      <div className="py-12 text-center text-gray-500 text-xs">No seller registrations found in database.</div>
                    ) : (
                      filterLeads(sellLeads).map((lead) => (
                        <div key={lead.id} className="bg-[#071325]/50 border border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center flex-wrap gap-2">
                              <h4 className="text-sm font-bold text-white">{lead.fullName}</h4>
                              <span className={`text-[9px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded-full ${
                                lead.status === 'new' 
                                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                                  : lead.status === 'contacted' 
                                  ? 'bg-amber-500/10 text-[#D4AF37] border border-[#D4AF37]/20 font-mono'
                                  : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono'
                              }`}>
                                {lead.status || 'new'}
                              </span>
                            </div>
                            
                            <p className="text-xs text-gray-400 flex items-center space-x-1.5 leading-none">
                              <Calendar className="w-3.5 h-3.5 text-gray-500" />
                              <span>{new Date(lead.createdAt).toLocaleString()}</span>
                            </p>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1 text-xs">
                              <div>
                                <span className="text-[10px] text-gray-500 block">Class Type</span>
                                <strong className="text-slate-300">{lead.propertyType}</strong>
                              </div>
                              <div>
                                <span className="text-[10px] text-gray-500 block">Registered Size</span>
                                <strong className="text-slate-300 font-mono">{lead.propertySize || 'N/A'}</strong>
                              </div>
                              <div>
                                <span className="text-[10px] text-gray-500 block">Expected Offer</span>
                                <strong className="text-[#D4AF37]">{lead.expectedPrice}</strong>
                              </div>
                              <div>
                                <span className="text-[10px] text-gray-500 block">Zoning Dimension</span>
                                <strong className="text-slate-400 font-mono text-[9px]">{lead.frontage && lead.depth ? `${lead.frontage}ft x ${lead.depth}ft` : 'N/A'}</strong>
                              </div>
                            </div>

                            {lead.mapLocationLink && (
                              <p className="text-[10px] text-amber-400/80 font-mono select-all uppercase">
                                MAP SURVEY URL: {lead.mapLocationLink}
                              </p>
                            )}

                            {lead.message && (
                              <p className="text-xs text-gray-300 bg-white/5 p-3 rounded-lg border border-white/5 italic">
                                "{lead.message}"
                              </p>
                            )}
                          </div>

                          <div className="flex sm:flex-col items-stretch sm:items-end justify-end gap-2 shrink-0">
                            <button
                              onClick={() => handleMarkLeadContacted(lead.id, 'sell', lead.status || 'new')}
                              className="px-3 py-1.5 text-[10px] font-bold rounded-lg border border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/5 hover:bg-[#D4AF37]/15 transition-all text-center flex items-center justify-center space-x-1"
                            >
                              <span>Update Status</span>
                            </button>
                            <a
                              href={`https://wa.me/${lead.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Jai Johar ${lead.fullName}! This is Imran Ali from Simnani Estates Raipur. I registered your Sell listing offer of *${lead.expectedPrice}* for *${lead.propertyType}* (${lead.propertySize || ''}). Shall we conduct a physical site valuation?`)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 text-[10px] tracking-wide text-center uppercase font-bold text-emerald-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-lg flex items-center justify-center space-x-1"
                            >
                              <MessageSquare className="w-3 h-3" />
                              <span>WhatsApp</span>
                            </a>
                            <button
                              onClick={() => handleDeleteLead(lead.id, 'sell')}
                              className="p-1.5 text-rose-400 hover:text-white bg-rose-500/5 hover:bg-rose-500/20 border border-rose-500/10 hover:border-rose-500/30 rounded-lg transition-all flex items-center justify-center self-end"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )
                  )}

                  {leadsSubTab === 'contact' && (
                    filterLeads(contactLeads).length === 0 ? (
                      <div className="py-12 text-center text-gray-500 text-xs">No consultation query forms received in portal logs.</div>
                    ) : (
                      filterLeads(contactLeads).map((lead) => (
                        <div key={lead.id} className="bg-[#071325]/50 border border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center flex-wrap gap-2">
                              <h4 className="text-sm font-bold text-white">{lead.fullName}</h4>
                              <span className={`text-[9px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded-full ${
                                lead.status === 'new' 
                                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono' 
                                  : lead.status === 'contacted' 
                                  ? 'bg-amber-500/10 text-[#D4AF37] border border-[#D4AF37]/20 font-mono'
                                  : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono'
                              }`}>
                                {lead.status || 'new'}
                              </span>
                            </div>
                            
                            <p className="text-xs text-gray-400 flex items-center space-x-1.5 leading-none">
                              <Calendar className="w-3.5 h-3.5 text-gray-500" />
                              <span>{new Date(lead.createdAt).toLocaleString()}</span>
                            </p>

                            <p className="text-xs text-gray-300 bg-white/5 p-3 rounded-lg border border-white/5 italic">
                              "{lead.message}"
                            </p>
                          </div>

                          <div className="flex sm:flex-col items-stretch sm:items-end justify-end gap-2 shrink-0">
                            <button
                              onClick={() => handleMarkLeadContacted(lead.id, 'contact', lead.status || 'new')}
                              className="px-3 py-1.5 text-[10px] font-bold rounded-lg border border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/5 hover:bg-[#D4AF37]/15 transition-all text-center flex items-center justify-center space-x-1"
                            >
                              <span>Update Status</span>
                            </button>
                            <a
                              href={`https://wa.me/${lead.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Jai Johar ${lead.fullName}! I am Imran Ali from Simnani Estates. I read your consultation question and am ready to clarify all registration rules. Let's arrange a call today.`)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 text-[10px] tracking-wide text-center uppercase font-bold text-emerald-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-lg flex items-center justify-center space-x-1"
                            >
                              <MessageSquare className="w-3 h-3" />
                              <span>WhatsApp</span>
                            </a>
                            <button
                              onClick={() => handleDeleteLead(lead.id, 'contact')}
                              className="p-1.5 text-rose-400 hover:text-white bg-rose-500/5 hover:bg-rose-500/20 border border-rose-500/10 hover:border-rose-500/30 rounded-lg transition-all flex items-center justify-center self-end"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: GENERAL WEBSITE CONTENT & BRANDING */}
            {activeTab === 'content' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Corporate Branding & Content Management</h2>
                  <p className="text-xs text-gray-400">
                    Directly revise the agency identity strings, primary consultant information, loading screens, and phone dials without editing database schemas code.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Company credentials */}
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Agency Brand Name</label>
                    <input
                      type="text"
                      value={draftConfig.logoText}
                      onChange={(e) => setDraftConfig({ ...draftConfig, logoText: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Brand Logo Emoji Icon (Fallback)</label>
                    <input
                      type="text"
                      value={draftConfig.logoIcon}
                      onChange={(e) => setDraftConfig({ ...draftConfig, logoIcon: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  {/* Company Logo Image upload directly */}
                  <div className="md:col-span-2 p-5 rounded-2xl bg-[#071325]/50 border border-white/5 space-y-3">
                    <label className="block text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest font-mono">Uploaded Company Logo Image (JPG/PNG/WEBP)</label>
                    
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      {draftConfig.logoUrl ? (
                        <div className="p-2 bg-[#0B1F3A] border border-white/10 rounded-xl relative group shrink-0">
                          <img 
                            src={draftConfig.logoUrl} 
                            alt="Agency Logo" 
                            referrerPolicy="no-referrer"
                            className="w-20 h-20 object-contain rounded-lg" 
                          />
                          <button
                            type="button"
                            onClick={() => setDraftConfig({ ...draftConfig, logoUrl: '' })}
                            className="absolute -top-1.5 -right-1.5 p-1 bg-red-500 rounded-full text-white cursor-pointer hover:bg-red-600 transition-colors"
                            title="Remove Logo image"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="w-20 h-20 bg-[#0B1F3A] border border-dashed border-white/20 rounded-xl flex items-center justify-center text-gray-500 shrink-0">
                          <ImageIcon className="w-6 h-6" />
                        </div>
                      )}

                      <div className="space-y-2 flex-grow w-full">
                        <div className="flex items-center gap-3">
                          <input
                            type="file"
                            accept="image/*"
                            id="logo-upload-input"
                            onChange={(e) => processImageFile(e, (b64) => setDraftConfig({ ...draftConfig, logoUrl: b64 }))}
                            className="hidden"
                          />
                          <label
                            htmlFor="logo-upload-input"
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-semibold text-white tracking-wide cursor-pointer inline-flex items-center space-x-1.5"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload PNG/JPG Logo File</span>
                          </label>

                          <span className="text-[10px] text-gray-500 font-mono">OR</span>
                        </div>
                        
                        <input
                          type="text"
                          placeholder="Paste Direct Image URL (Unsplash etc.)"
                          value={draftConfig.logoUrl}
                          onChange={(e) => setDraftConfig({ ...draftConfig, logoUrl: e.target.value })}
                          className="w-full px-3 py-1.5 bg-[#071325] border border-white/10 rounded-lg text-white placeholder-gray-500 text-xs focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Leader details */}
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Principal Consultant Name</label>
                    <input
                      type="text"
                      value={draftConfig.consultantName}
                      onChange={(e) => setDraftConfig({ ...draftConfig, consultantName: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Consultant Corporate Title</label>
                    <input
                      type="text"
                      value={draftConfig.consultantTitle}
                      onChange={(e) => setDraftConfig({ ...draftConfig, consultantTitle: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  {/* Phone & Address details */}
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Display Phone String</label>
                    <input
                      type="text"
                      value={draftConfig.phone}
                      onChange={(e) => setDraftConfig({ ...draftConfig, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Dialable Raw Numbers (+917869829723)</label>
                    <input
                      type="text"
                      value={draftConfig.phoneRaw}
                      onChange={(e) => setDraftConfig({ ...draftConfig, phoneRaw: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Agency Main Address String</label>
                    <input
                      type="text"
                      value={draftConfig.address}
                      onChange={(e) => setDraftConfig({ ...draftConfig, address: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Primary Operating Area (e.g. Raipur)</label>
                    <input
                      type="text"
                      value={draftConfig.operatingArea}
                      onChange={(e) => setDraftConfig({ ...draftConfig, operatingArea: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Operating Status Hours</label>
                    <input
                      type="text"
                      value={draftConfig.operatingHours}
                      onChange={(e) => setDraftConfig({ ...draftConfig, operatingHours: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  {/* LOADING SCREEN DETAILS CONFIG */}
                  <div className="md:col-span-2 border-t border-white/5 pt-6 mt-2 space-y-4">
                    <h3 className="text-xs font-bold font-mono tracking-widest text-[#D4AF37] uppercase">Custom Splash Loading Screen config</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Loader Logo Emoji</label>
                        <input
                          type="text"
                          value={draftConfig.loadingLogo || '🏠'}
                          onChange={(e) => setDraftConfig({ ...draftConfig, loadingLogo: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Loader Brand Header</label>
                        <input
                          type="text"
                          value={draftConfig.loadingText || 'SIMNANI ESTATES'}
                          onChange={(e) => setDraftConfig({ ...draftConfig, loadingText: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">Loader subtext tagline</label>
                        <input
                          type="text"
                          value={draftConfig.loadingSubtext || 'Buy • Sell • Rent'}
                          onChange={(e) => setDraftConfig({ ...draftConfig, loadingSubtext: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#071325]/80 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Social media connections */}
                  <div className="md:col-span-2 border-t border-white/5 pt-6 mt-2 space-y-4">
                    <h3 className="text-xs font-bold font-mono tracking-widest text-[#D4AF37] uppercase">Social Media Handles URLs</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Facebook Page Link</label>
                        <input
                          type="text"
                          value={draftConfig.socialFb}
                          onChange={(e) => setDraftConfig({ ...draftConfig, socialFb: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Instagram Handle Page</label>
                        <input
                          type="text"
                          value={draftConfig.socialInsta}
                          onChange={(e) => setDraftConfig({ ...draftConfig, socialInsta: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Twitter Profile Link</label>
                        <input
                          type="text"
                          value={draftConfig.socialTwitter}
                          onChange={(e) => setDraftConfig({ ...draftConfig, socialTwitter: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">YouTube Channel Channel</label>
                        <input
                          type="text"
                          value={draftConfig.socialYoutube}
                          onChange={(e) => setDraftConfig({ ...draftConfig, socialYoutube: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section Toggles */}
                  <div className="md:col-span-2 border-t border-white/5 pt-6 mt-2 space-y-3">
                    <h3 className="text-xs font-bold font-mono tracking-widest text-[#D4AF37] uppercase">Homepage Section Switches</h3>
                    <p className="text-[10px] text-gray-400">Toggle sections on the website interface instantly as your marketing requirements shift.</p>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
                      {Object.keys(draftConfig.sections || {}).map((sectionKey) => {
                        const isEnabled = (draftConfig.sections as any)[sectionKey];
                        const nameFormatted = sectionKey.replace('show', '').toUpperCase();
                        
                        return (
                          <button
                            key={sectionKey}
                            type="button"
                            onClick={() => {
                              const updatedSects = { ...draftConfig.sections, [sectionKey]: !isEnabled };
                              setDraftConfig({ ...draftConfig, sections: updatedSects });
                            }}
                            className={`p-3 rounded-xl border text-xs font-bold font-mono tracking-wide text-center uppercase flex items-center justify-center space-x-2 transition-all ${
                              isEnabled 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/35'
                                : 'bg-red-500/5 text-rose-400/80 border-rose-500/10'
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${isEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
                            <span>{nameFormatted}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* TAB 3: PROPERTIES LISTINGS MANAGER */}
            {activeTab === 'properties' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-white mb-1">Properties Manager Core</h2>
                    <p className="text-xs text-gray-400">
                      Add, modify guidelines, adjust pricing, upload images, and register structural features on property listings cards.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setEditingProperty({
                        name: '',
                        type: PropertyType.RESIDENTIAL,
                        location: '',
                        price: '₹',
                        numericPrice: 1000000,
                        area: '',
                        beds: 3,
                        baths: 3,
                        description: '',
                        image: '',
                        features: ['24/7 Security', 'Italian Marble flooring', 'Frontage Direct Access'],
                        featured: true
                      });
                      setShowPropertyModal(true);
                    }}
                    className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] hover:from-[#D4AF37] hover:to-amber-400 text-[#0B1F3A] font-bold text-xs uppercase tracking-wide cursor-pointer transition-all hover:scale-[1.02]"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Post New Property</span>
                  </button>
                </div>

                {/* Filter properties list */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search listed properties by location, name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#071325]/70 border border-white/10 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                  <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
                </div>

                {/* Listings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {draftConfig.properties
                    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((prop) => (
                      <div key={prop.id} className="bg-[#071325]/50 border border-white/5 rounded-2xl overflow-hidden flex items-stretch">
                        <div className="w-24 sm:w-32 relative shrink-0">
                          <img
                            src={prop.image}
                            alt={prop.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-amber-500 text-[8px] font-mono font-bold text-[#071325]">
                            {prop.type}
                          </span>
                        </div>

                        <div className="p-4 flex flex-col justify-between flex-grow min-w-0">
                          <div className="space-y-1">
                            <h4 className="text-xs sm:text-sm font-bold text-white truncate">{prop.name}</h4>
                            <p className="text-[10px] text-gray-400 truncate flex items-center space-x-1">
                              <MapPin className="w-3 h-3 text-gray-500 shrink-0" />
                              <span className="truncate">{prop.location}</span>
                            </p>
                            <p className="text-xs font-mono text-[#D4AF37] font-semibold">{prop.price}</p>
                          </div>

                          <div className="flex items-center justify-between border-t border-white/5 pt-2.5 mt-2">
                            <span className="text-[10px] font-mono text-gray-500">{prop.area}</span>
                            
                            <div className="flex items-center space-x-1.5 shrink-0">
                              <button
                                onClick={() => {
                                  setEditingProperty({ ...prop });
                                  setShowPropertyModal(true);
                                }}
                                className="p-1 px-2 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 text-slate-300 hover:text-[#D4AF37] text-[10px] font-bold flex items-center space-x-1 transition-all"
                              >
                                <Edit className="w-3 h-3" />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteProperty(prop.id)}
                                className="p-1 rounded-md bg-rose-500/5 hover:bg-rose-500/15 border border-rose-500/10 text-rose-450 transition-all"
                              >
                                <Trash2 className="w-3 h-3 text-rose-400" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* TAB 4: HERO HEADLINES & BACKGROUND CONTROLS */}
            {activeTab === 'hero' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Hero Sections & Banner Sliders</h2>
                  <p className="text-xs text-gray-400">
                    Modify the primary greetings copy elements, core slider visuals, trust badges, and home page statistics panels.
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-4">
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Hero Primary Headline Prefix</label>
                      <input
                        type="text"
                        value={draftConfig.heroTitle}
                        onChange={(e) => setDraftConfig({ ...draftConfig, heroTitle: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white text-sm"
                      />
                    </div>
                    <div className="md:col-span-8">
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Hero highlighted keyword Tag</label>
                      <input
                        type="text"
                        value={draftConfig.heroHighlight}
                        onChange={(e) => setDraftConfig({ ...draftConfig, heroHighlight: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Hero Description subtitle text block</label>
                    <textarea
                      rows={4}
                      value={draftConfig.heroSubtitle}
                      onChange={(e) => setDraftConfig({ ...draftConfig, heroSubtitle: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white text-xs resize-none leading-relaxed"
                    />
                  </div>

                  {/* Slideshow image banner inputs */}
                  <div className="p-5 rounded-2xl bg-[#071325]/50 border border-white/5 space-y-4">
                    <h3 className="text-xs font-bold font-mono tracking-widest text-[#D4AF37] uppercase flex items-center space-x-1.5">
                      <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                      <span>Uploaded Hero Banner Slideshow Carousel Images</span>
                    </h3>
                    <p className="text-[10px] text-gray-400">Provide up to 4 gorgeous layout photos that fadingly cycle on the hero background.</p>
                    
                    <div className="space-y-3">
                      {(draftConfig.heroBanners || []).map((slide, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-3 bg-[#0B1F3A]/40 p-3 rounded-xl border border-white/5">
                          <img 
                            src={slide} 
                            alt={`Slide ${sIdx + 1}`} 
                            referrerPolicy="no-referrer"
                            className="w-12 h-10 object-cover rounded-md border border-white/10 shrink-0" 
                          />
                          
                          <input
                            type="text"
                            value={slide}
                            onChange={(e) => {
                              const list = [...(draftConfig.heroBanners || [])];
                              list[sIdx] = e.target.value;
                              setDraftConfig({ ...draftConfig, heroBanners: list });
                            }}
                            placeholder="Enter slide photograph web source URL"
                            className="w-full px-3 py-1.5 bg-[#071325] border border-white/10 rounded-lg text-white text-xs"
                          />

                          <input
                            type="file"
                            accept="image/*"
                            id={`hero-slide-upload-${sIdx}`}
                            onChange={(e) => processImageFile(e, (b64) => {
                              const list = [...(draftConfig.heroBanners || [])];
                              list[sIdx] = b64;
                              setDraftConfig({ ...draftConfig, heroBanners: list });
                            })}
                            className="hidden"
                          />
                          <label
                            htmlFor={`hero-slide-upload-${sIdx}`}
                            className="p-1 px-2 shrink-0 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-[9px] font-mono text-slate-300 font-bold uppercase cursor-pointer"
                            title="Upload File"
                          >
                            Upload File
                          </label>

                          <button
                            type="button"
                            onClick={() => {
                              const list = (draftConfig.heroBanners || []).filter((_, i) => i !== sIdx);
                              setDraftConfig({ ...draftConfig, heroBanners: list });
                            }}
                            className="p-1 text-rose-450 hover:bg-rose-500/10 rounded"
                            title="Delete Slide"
                          >
                            <X className="w-4 h-4 text-rose-400" />
                          </button>
                        </div>
                      ))}

                      {/* Add another slide banner */}
                      {(draftConfig.heroBanners || []).length < 5 && (
                        <button
                          type="button"
                          onClick={() => {
                            const list = [...(draftConfig.heroBanners || []), 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'];
                            setDraftConfig({ ...draftConfig, heroBanners: list });
                          }}
                          className="w-full py-2 bg-white/5 border border-dashed border-white/10 rounded-xl text-xs font-mono text-[#D4AF37] hover:bg-white/10 transition-all flex items-center justify-center space-x-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Append Hero Banner Slide URL</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* General Stats Custom panel */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 pt-6 mt-4">
                    {(draftConfig.stats || []).map((st, sIdx) => (
                      <div key={sIdx} className="p-3 bg-[#071325]/50 border border-white/5 rounded-xl space-y-1.5">
                        <label className="block text-[9px] font-bold font-mono text-[#D4AF37] uppercase">Stat Point {sIdx + 1} Valuation / Desc</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={st.val}
                            onChange={(e) => {
                              const list = [...(draftConfig.stats || [])];
                              list[sIdx].val = e.target.value;
                              setDraftConfig({ ...draftConfig, stats: list });
                            }}
                            placeholder="e.g. 500+"
                            className="w-1/3 px-2 py-1 bg-[#071325] border border-white/10 rounded-lg text-white font-mono text-xs text-center"
                          />
                          <input
                            type="text"
                            value={st.desc}
                            onChange={(e) => {
                              const list = [...(draftConfig.stats || [])];
                              list[sIdx].desc = e.target.value;
                              setDraftConfig({ ...draftConfig, stats: list });
                            }}
                            placeholder="e.g. Happy Clients"
                            className="w-2/3 px-2 py-1 bg-[#071325] border border-white/10 rounded-lg text-white text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            )}

            {/* TAB 5: GALLERY GRID PHOTOGRAPHS CMS */}
            {activeTab === 'gallery' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Gallery Photogrid Portfolio Builder</h2>
                  <p className="text-xs text-gray-400">
                    Upload physical files directly, write custom layout titles, allocate property category filters, and show off Raipur landmarks.
                  </p>
                </div>

                {/* Add new photograph form inline */}
                <div className="p-5 rounded-2xl bg-[#071325]/50 border border-white/5 space-y-4">
                  <h3 className="text-xs font-bold font-mono tracking-widest text-[#D4AF37] uppercase">Insert New Photograph to Website Grid</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                    <div className="md:col-span-5">
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Photograph Title / Target Area</label>
                      <input
                        type="text"
                        placeholder="e.g. Luxury Gated Duplex Entrance"
                        id="new-gal-title"
                        className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-xl text-white text-xs focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Display Category</label>
                      <select
                        id="new-gal-cat"
                        className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-xl text-white text-xs focus:outline-none"
                      >
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Agricultural">Agricultural</option>
                        <option value="Industrial">Industrial</option>
                        <option value="Office Visits">Office Visits</option>
                        <option value="Site Visits">Site Visits</option>
                      </select>
                    </div>

                    <div className="md:col-span-4 flex items-center justify-between gap-2.5">
                      <div className="flex-grow">
                        <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Image File Upload</label>
                        <input
                          type="file"
                          accept="image/*"
                          id="gal-file-helper"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const r = new FileReader();
                              r.onloadend = () => {
                                if (typeof r.result === 'string') {
                                  const textUrlInput = document.getElementById('new-gal-url') as HTMLInputElement;
                                  if (textUrlInput) textUrlInput.value = r.result;
                                }
                              };
                              r.readAsDataURL(file);
                            }
                          }}
                          className="hidden"
                        />
                        <label
                          htmlFor="gal-file-helper"
                          className="px-3 py-1.5 bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300 rounded-lg cursor-pointer inline-block text-center w-full"
                        >
                          Choose Local File
                        </label>
                      </div>
                    </div>

                    <div className="md:col-span-8">
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1 font-mono">OR Paste Direct Image URL</label>
                      <input
                        type="text"
                        placeholder="Paste direct JPG or PNG website URL path"
                        id="new-gal-url"
                        className="w-full px-3 py-1.5 bg-[#071325] border border-white/10 rounded-xl text-white text-xs focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-4">
                      <button
                        type="button"
                        onClick={() => {
                          const tInput = document.getElementById('new-gal-title') as HTMLInputElement;
                          const cSelect = document.getElementById('new-gal-cat') as HTMLSelectElement;
                          const uInput = document.getElementById('new-gal-url') as HTMLInputElement;
                          
                          if (tInput && cSelect && uInput) {
                            handleAddGalleryItem(tInput.value, cSelect.value, uInput.value);
                            tInput.value = '';
                            uInput.value = '';
                          }
                        }}
                        className="w-full py-2.5 px-4 bg-[#D4AF37] hover:bg-amber-400 text-[#071325] font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
                      >
                        Add to Gallery Grid
                      </button>
                    </div>
                  </div>
                </div>

                {/* Gallery List items with micro thumbnails */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {(draftConfig.galleryItems || []).map((gal) => (
                    <div key={gal.id} className="bg-[#071325]/60 border border-white/5 rounded-2xl overflow-hidden relative group">
                      <div className="aspect-square relative">
                        <img 
                          src={gal.image} 
                          alt={gal.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover" 
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteGalleryItem(gal.id)}
                          className="absolute top-2 right-2 p-1.5 bg-red-600/90 text-white rounded-xl hover:bg-red-700 cursor-pointer transition-all border border-red-500/25"
                          title="Delete Photograph"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="p-2.5 space-y-1">
                        <span className="text-[8px] font-mono font-black text-[#D4AF37] uppercase">{gal.category}</span>
                        <h5 className="text-[10px] font-sans font-bold text-slate-200 truncate leading-none">{gal.title}</h5>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: CLIENT REVIEWS & TESTIMONIALS */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-white mb-1">Verified Client Reviews & Testimonials</h2>
                    <p className="text-xs text-gray-400">
                      Feature customer success stories on the carousel slides to generate instant operating goodwill and build bulletproof local buyer authority.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setEditingReview({
                        name: '',
                        location: 'Raipur',
                        comment: '',
                        rating: 5,
                        date: new Date().toISOString().split('T')[0]
                      });
                      setShowReviewModal(true);
                    }}
                    className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#0B1F3A] font-bold text-xs uppercase tracking-wide cursor-pointer transition-all hover:scale-102"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Testimonial</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draftConfig.reviews.map((rev) => (
                    <div key={rev.id} className="p-4 bg-[#071325]/50 border border-white/5 rounded-2xl flex items-start justify-between gap-4">
                      <div className="space-y-1 flex-grow">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-sm font-bold text-white">{rev.name}</h4>
                          <span className="text-xs text-gray-500">•</span>
                          <span className="text-[10px] text-gray-400 font-mono">{rev.location}</span>
                        </div>
                        
                        <div className="flex items-center space-x-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3 h-3 ${i < rev.rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-650'}`} 
                            />
                          ))}
                        </div>

                        <p className="text-xs text-slate-350 italic font-sans leading-relaxed">
                          "{rev.comment}"
                        </p>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        <button
                          onClick={() => {
                            setEditingReview({ ...rev });
                            setShowReviewModal(true);
                          }}
                          className="p-1 px-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold text-[#D4AF37] transition-all"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteReview(rev.id)}
                          className="p-1 rounded-lg bg-rose-500/5 hover:bg-rose-500/15 border border-rose-500/10 text-rose-400 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 7: INTEGRATIONS & SEO META tags */}
            {activeTab === 'seomap' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Search Engine Optimization & Map Embed</h2>
                  <p className="text-xs text-gray-400">
                    Instantly re-tune structural titles, meta description tags, targeted indexing terms and Google Maps coordinates to climb Google Search rankings completely dynamically.
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="p-5 rounded-2xl bg-[#071325]/50 border border-white/5 space-y-4">
                    <h3 className="text-xs font-bold font-mono tracking-widest text-[#D4AF37] uppercase flex items-center space-x-1.5">
                      <MapPin className="w-4 h-4 text-[#D4AF37]" />
                      <span>Google Map Coordinates & Embed source</span>
                    </h3>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Map Query Address (Directions destination)</label>
                      <input
                        type="text"
                        value={draftConfig.mapAddressQuery}
                        onChange={(e) => setDraftConfig({ ...draftConfig, mapAddressQuery: e.target.value })}
                        placeholder="e.g. Currency Tower VIP Road Corner Raipur Chhattisgarh India"
                        className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Google Maps Embed Iframe Src (URL only)</label>
                      <textarea
                        rows={3}
                        value={draftConfig.mapEmbedSrc}
                        onChange={(e) => setDraftConfig({ ...draftConfig, mapEmbedSrc: e.target.value })}
                        placeholder="Paste standard src value from google maps share embed code iframe elements"
                        className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white text-xs resize-none"
                      />
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#071325]/50 border border-white/5 space-y-4">
                    <h3 className="text-xs font-bold font-mono tracking-widest text-[#D4AF37] uppercase flex items-center space-x-1.5">
                      <Globe className="w-4 h-4 text-[#D4AF37]" />
                      <span>Search Engine Optimization Crawler Configurations</span>
                    </h3>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Dynamic Page Title tag</label>
                      <input
                        type="text"
                        value={draftConfig.seoTitle}
                        onChange={(e) => setDraftConfig({ ...draftConfig, seoTitle: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white text-xs font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Dynamic Page Meta-Description Tag snippet</label>
                      <textarea
                        rows={3}
                        value={draftConfig.seoMetaDescription}
                        onChange={(e) => setDraftConfig({ ...draftConfig, seoMetaDescription: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white text-xs resize-none leading-relaxed"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Dynamic Page SEO targeted Keywords collection (Comma-Separated)</label>
                      <textarea
                        rows={2}
                        value={draftConfig.seoKeywordsString}
                        onChange={(e) => setDraftConfig({ ...draftConfig, seoKeywordsString: e.target.value })}
                        placeholder="Raipur properties, real estate raipur, best plots in raipur"
                        className="w-full px-4 py-2.5 bg-[#071325] border border-white/10 rounded-xl text-white text-xs leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* LUXURY SLIDE-IN PROPERTY EDITOR MODAL */}
      <AnimatePresence>
        {showPropertyModal && editingProperty && (
          <motion.div
            id="property-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
          >
            <motion.div
              id="property-modal-box"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#0B1F3A] border border-white/10 p-6 sm:p-8 rounded-3xl shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider font-sans">
                  {editingProperty.id ? 'Edit Property Record' : 'Post New Raipur Property'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowPropertyModal(false)}
                  className="p-1 px-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-white"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <label className="block text-[9px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Property Display Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Shankar Nagar Premium Villa"
                    value={editingProperty.name || ''}
                    onChange={(e) => setEditingProperty({ ...editingProperty, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Property Categorical Class</label>
                  <select
                    value={editingProperty.type || PropertyType.RESIDENTIAL}
                    onChange={(e) => setEditingProperty({ ...editingProperty, type: e.target.value as PropertyType })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white"
                  >
                    <option value={PropertyType.RESIDENTIAL}>Residential Listing</option>
                    <option value={PropertyType.COMMERCIAL}>Commercial Showroom</option>
                    <option value={PropertyType.AGRICULTURAL}>Agricultural Land Plot</option>
                    <option value={PropertyType.INDUSTRIAL}>Industrial Complex Area</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Display Location Zone</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. VIP Road Corner, Currency Tower, Raipur"
                    value={editingProperty.location || ''}
                    onChange={(e) => setEditingProperty({ ...editingProperty, location: e.target.value })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Display Price Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹1.25 Cr"
                    value={editingProperty.price || ''}
                    onChange={(e) => setEditingProperty({ ...editingProperty, price: e.target.value })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Dimension size area</label>
                  <input
                    type="text"
                    placeholder="e.g. 3,200 Sq.Ft."
                    value={editingProperty.area || ''}
                    onChange={(e) => setEditingProperty({ ...editingProperty, area: e.target.value })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Beds count</label>
                    <input
                      type="number"
                      value={editingProperty.beds || 0}
                      onChange={(e) => setEditingProperty({ ...editingProperty, beds: parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Baths count</label>
                    <input
                      type="number"
                      value={editingProperty.baths || 0}
                      onChange={(e) => setEditingProperty({ ...editingProperty, baths: parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white font-mono"
                    />
                  </div>
                </div>

                {/* Direct Property Card Image uploader inside editing modal */}
                <div className="sm:col-span-2 p-4 bg-[#071325]/60 border border-white/5 rounded-xl space-y-3">
                  <span className="block text-[9px] font-bold text-[#D4AF37] uppercase tracking-widest font-mono">Property Card Backdrop Photography File Upload</span>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {editingProperty.image ? (
                      <img 
                        src={editingProperty.image} 
                        alt="Preview" 
                        referrerPolicy="no-referrer"
                        className="w-20 h-16 object-cover rounded-md border border-white/10 shrink-0" 
                      />
                    ) : (
                      <div className="w-20 h-16 bg-[#071325] border border-dashed border-white/20 rounded-md flex items-center justify-center text-gray-600 shrink-0">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                    )}

                    <div className="flex-grow w-full space-y-1.5 text-xs">
                      <div className="flex items-center gap-2">
                        <input
                          type="file"
                          accept="image/*"
                          id="prop-modal-img-file"
                          onChange={(e) => processImageFile(e, (b64) => setEditingProperty({ ...editingProperty, image: b64 }))}
                          className="hidden"
                        />
                        <label
                          htmlFor="prop-modal-img-file"
                          className="px-3 py-1 bg-white/5 border border-white/10 text-[9px] text-white font-mono uppercase tracking-wide rounded cursor-pointer"
                        >
                          Choose Local File
                        </label>
                        <span className="text-[9px] text-gray-500 font-mono">OR Paste URL below</span>
                      </div>
                      <input
                        type="text"
                        placeholder="Paste web photograph JPG/PNG address link"
                        value={editingProperty.image || ''}
                        onChange={(e) => setEditingProperty({ ...editingProperty, image: e.target.value })}
                        className="w-full px-3 py-1 bg-[#071325] border border-white/10 rounded text-[11px] text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[9px] font-bold text-gray-450 uppercase tracking-widest mb-1.5 font-mono">Interactive Property Description block</label>
                  <textarea
                    rows={3}
                    placeholder="Provide a brief summaries of layout specifications, direct SUV visitation schedules, registry status..."
                    value={editingProperty.description || ''}
                    onChange={(e) => setEditingProperty({ ...editingProperty, description: e.target.value })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white placeholder-gray-600 resize-none leading-relaxed"
                  />
                </div>

                {/* Amenities checklist editor */}
                <div className="sm:col-span-2 space-y-2">
                  <label className="block text-[9px] font-bold text-gray-450 uppercase tracking-widest font-mono">Property High-value Highlights checklists</label>
                  
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[
                      'Exhaustive title checks', 'Direct Owner interaction', 'Guided SUV Visit', 'Registry mutation checks',
                      'Private Pool', 'Italian Marble flooring', 'Grand Gated Community', 'Main Highway Facing',
                      'Borewell sweet water', 'FM2 concrete flooring', 'PEB steel frames', 'Glazed modern elevations'
                    ].map((feature) => {
                      const isSelected = (editingProperty.features || []).includes(feature);
                      return (
                        <button
                          key={feature}
                          type="button"
                          onClick={() => handleTogglePropertyFeature(feature)}
                          className={`px-2.5 py-1 rounded-full border text-[9px] font-bold font-mono tracking-wide uppercase transition-all ${
                            isSelected
                              ? 'bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/70'
                              : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          {feature}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Featured checkbox */}
                <div className="sm:col-span-2 flex items-center space-x-2 bg-[#071325]/40 p-3 rounded-xl border border-white/5">
                  <input
                    type="checkbox"
                    id="prop-featured-toggle"
                    checked={editingProperty.featured || false}
                    onChange={(e) => setEditingProperty({ ...editingProperty, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#D4AF37]"
                  />
                  <label htmlFor="prop-featured-toggle" className="text-[11px] font-bold font-mono text-[#D4AF37] uppercase tracking-wider cursor-pointer">Pin as Featured Top Spotlight Banner</label>
                </div>

              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setShowPropertyModal(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold rounded-xl"
                >
                  Discard Changes
                </button>
                <button
                  type="button"
                  onClick={handleSaveProperty}
                  className="px-6 py-2 bg-gradient-to-r from-amber-500 to-[#D4AF37] text-[#011425] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer"
                >
                  Confirm & Save Property state
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LUXURY REVIEW EDITOR MODAL */}
      <AnimatePresence>
        {showReviewModal && editingReview && (
          <motion.div
            id="review-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              id="review-modal-box"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#0B1F3A] border border-white/10 p-6 rounded-3xl shadow-2xl relative space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
                  {editingReview.id ? 'Edit Client Review' : 'Create New Client Review'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="p-1 px-2 text-white bg-white/5 rounded-lg"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block text-[9px] font-bold text-gray-440 uppercase tracking-widest mb-1 font-mono">Client Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sandeep Sharma"
                    value={editingReview.name || ''}
                    onChange={(e) => setEditingReview({ ...editingReview, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-440 uppercase tracking-widest mb-1 font-mono">Client Location Place</label>
                  <input
                    type="text"
                    value={editingReview.location || ''}
                    onChange={(e) => setEditingReview({ ...editingReview, location: e.target.value })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-440 uppercase tracking-widest mb-1 font-mono">Star rating (1 to 5 Stars)</label>
                  <select
                    value={editingReview.rating || 5}
                    onChange={(e) => setEditingReview({ ...editingReview, rating: parseInt(e.target.value) || 5 })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-[#D4AF37] font-bold"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 Star Experience)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 Star Good)</option>
                    <option value={3}>⭐⭐⭐ (3 Star Standard)</option>
                    <option value={2}>⭐⭐ (2 Star Satisfied)</option>
                    <option value={1}>⭐ (1 Star Action required)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-gray-440 uppercase tracking-widest mb-1 font-mono">Review Comment text block</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Bilingual or English customer comment regarding Imran Ali's guidance..."
                    value={editingReview.comment || ''}
                    onChange={(e) => setEditingReview({ ...editingReview, comment: e.target.value })}
                    className="w-full px-3 py-2 bg-[#071325] border border-white/10 rounded-lg text-white placeholder-gray-650 resize-none leading-relaxed"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 rounded-lg uppercase font-mono text-[9px]"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={handleSaveReview}
                  className="px-5 py-1.5 bg-[#D4AF37] text-[#071325] font-bold rounded-lg uppercase text-[10px]"
                >
                  Confirm Testimonial
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOAT SUCCESS TOAST FEEDBACK NOTIFICATION */}
      <AnimatePresence>
        {toast && (
          <motion.div
            id="cms-vibe-toast"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`fixed bottom-5 right-5 z-50 p-4 rounded-2xl shadow-2xl border flex items-center space-x-3 max-w-md ${
              toast.type === 'success' 
                ? 'bg-emerald-950/95 border-emerald-500/50 text-emerald-300' 
                : 'bg-indigo-950/95 border-indigo-500/50 text-indigo-300'
            }`}
          >
            <div className="p-2 rounded-xl bg-white/5">
              <CheckCircle className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-xs font-semibold leading-relaxed font-sans">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
