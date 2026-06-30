/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property, PropertyType, Review, Service } from './types';

export interface WebsiteConfig {
  logoText: string;
  logoIcon: string;
  logoUrl: string;
  consultantName: string;
  consultantTitle: string;
  phone: string;
  phoneRaw: string;
  address: string;
  operatingArea: string;
  operatingHours: string;
  whatsappText: string;
  socialFb: string;
  socialInsta: string;
  socialTwitter: string;
  socialYoutube: string;
  
  // Section switches
  sections: {
    showHome: boolean;
    showAbout: boolean;
    showServices: boolean;
    showFeatured: boolean;
    showGallery: boolean;
    showInquiries: boolean;
    showReviews: boolean;
    showMap: boolean;
    showContact: boolean;
    showStats: boolean;
  };

  // Homepage / Hero Content
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroBanners: string[];
  stats: { val: string; desc: string }[];

  // About Section
  aboutTitle: string;
  aboutSubtitle: string;
  aboutDesc1: string;
  aboutDesc2: string;
  aboutHighlights: string[];
  aboutImageUrl: string;
  aboutBadgeTitle: string;
  aboutBadgeDesc: string;

  // Collections
  trustBadges: { id: string; text: string }[];
  services: Service[];
  properties: Property[];
  reviews: Review[];
  galleryItems: { id: string; category: string; title: string; image: string }[];

  // Geo Location Map
  mapAddressQuery: string;
  mapEmbedSrc: string;

  // SEO Configurations
  seoTitle: string;
  seoMetaDescription: string;
  seoKeywordsString: string;

  // Loading settings
  loadingLogo: string;
  loadingText: string;
  loadingSubtext: string;
}

export const DEFAULT_WEBSITE_CONFIG: WebsiteConfig = {
  logoText: 'SIMNANI ESTATES',
  logoIcon: '🏠',
  logoUrl: '',
  consultantName: 'Imran Ali',
  consultantTitle: 'Founder',
  phone: '+91 78698 29723',
  phoneRaw: '+917869829723',
  address: 'Shop No. 1080, First Floor, Beside House of Sansa, Currency Tower, VIP Road Corner, Raipur, Chhattisgarh, India',
  operatingArea: 'Raipur, Chhattisgarh',
  operatingHours: 'Open Until 7:00 PM',
  whatsappText: 'Hello Simnani Estates, I am interested in a property.',
  socialFb: 'https://www.facebook.com/share/18tKaTbQYg/',
  socialInsta: 'https://www.instagram.com/simnani.groups',
  socialTwitter: '',
  socialYoutube: '',

  sections: {
    showHome: true,
    showAbout: true,
    showServices: true,
    showFeatured: true,
    showGallery: true,
    showInquiries: true,
    showReviews: true,
    showMap: true,
    showContact: true,
    showStats: true
  },

  heroTitle: 'Find Your',
  heroHighlight: 'Dream Property',
  heroSubtitle: 'Buy, Sell & Rent Residential, Commercial, Agricultural and Industrial Properties with Trusted Local Experts. Personalized assistance from initial survey maps to final registry mutation.',
  heroBanners: [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'
  ],
  
  stats: [
    { val: '500+', desc: 'Properties Listed' },
    { val: '100+', desc: 'Successful Deals' },
    { val: '5.0★', desc: 'Customer Rating' }
  ],

  aboutTitle: 'About Simnani Estates',
  aboutSubtitle: 'ESTABLISHED CREDENTIAL',
  aboutDesc1: 'Simnani Estates helps clients buy, sell, rent and invest in premium properties across Raipur. We specialize in residential projects, commercial projects, premium plots, and industrial land while offering transparent guidance, verified opportunities, and professional support from inquiry to final registration.',
  aboutDesc2: 'Under the expert leadership of Imran Ali, our consultancy has earned unparalleled customer goodwill. We prevent costly real estate blindspots by conducting exhaustive title search, boundary survey checks, mutation history audits, and local masterplan zoning reviews.',
  aboutHighlights: [
    'Exhaustive Title Mutative Verifications',
    'Direct Interaction with Real Owners',
    'Free Guided Site Visit in Premium SUV',
    'Registry Stamp & Municipal mutation support'
  ],
  aboutImageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80',
  aboutBadgeTitle: 'A-Z Genuineness Promised',
  aboutBadgeDesc: 'Licensed registrar registry mutations and municipal transfer guarantees.',

  trustBadges: [
    { id: 'b1', text: 'Verified Property Consultant' },
    { id: 'b2', text: 'Quick Response' },
    { id: 'b3', text: 'Trusted Local Expert' },
    { id: 'b4', text: '5 Star Rated Service' },
    { id: 'b5', text: 'Property Investment Specialist' },
    { id: 'b6', text: 'End-to-End Assistance' }
  ],

  services: [
    {
      id: 's-1',
      title: 'Residential Projects',
      description: 'Premium housing projects, independent luxury bungalows, grand villas, and gated communities with modern amenities across Raipur.',
      iconName: 'Home'
    },
    {
      id: 's-2',
      title: 'Commercial Projects',
      description: 'Grade-A corporate showrooms, retail complexes, modern business parks, and office spaces in Raipur\'s busiest commercial corridors.',
      iconName: 'Building'
    },
    {
      id: 's-3',
      title: 'Premium Plots',
      description: 'Exquisite residential, commercial, and investment plots with clear titles and fast registration processing.',
      iconName: 'Compass'
    },
    {
      id: 's-4',
      title: 'Industrial Land',
      description: 'Logistically strategic industrial plots, manufacturing yards, and workshop layouts tailored for:\n• Light Industrial Land\n• Medium Industrial Land\n• Heavy Industrial Land\n• Special Industrial Land',
      iconName: 'Factory'
    }
  ],

  properties: [
    {
      id: 'prop-1',
      name: 'The Golden Crest Villa',
      type: PropertyType.RESIDENTIAL,
      location: 'VIP Road, Lakhonagar, Raipur',
      price: '₹2.45 Cr',
      numericPrice: 24500000,
      area: '4,200 Sq.Ft.',
      beds: 4,
      baths: 5,
      featured: true,
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      description: 'An architectural marvel featuring high-end Italian marble, double-height living areas, private landscaped gardens, and premium modular kitchens. Situated in the most premium locality on VIP Road, Raipur.',
      features: ['Private Pool', 'Double-Height Lobby', '24/7 Security', 'Italian Marble Flooring', '3 Car Parking Spots', 'Servant Quarters']
    },
    {
      id: 'prop-2',
      name: 'Currency Tower Elite Offices',
      type: PropertyType.COMMERCIAL,
      location: 'VIP Road Corner, Currency Tower, Raipur',
      price: '₹1.80 Cr',
      numericPrice: 18000000,
      area: '3,200 Sq.Ft.',
      featured: true,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      description: 'A premium, grade-A corporate showroom and office space featuring a 40-foot wide frontage facing the busy VIP Road. Excellent footfall and high-end glass elevation design, perfect for clinics, banks, or franchise outlets.',
      features: ['Main Road Facing', '40ft Wide Frontage', 'Ample Customer Parking', 'Power Backup', 'Glass Facade Elevation', 'High Ceilings']
    },
    {
      id: 'prop-3',
      name: 'Shankar Nagar Regal Residency',
      type: PropertyType.RESIDENTIAL,
      location: 'Shankar Nagar, Raipur',
      price: '₹85 Lakhs',
      numericPrice: 8500000,
      area: '2,150 Sq.Ft.',
      beds: 3,
      baths: 3,
      featured: true,
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      description: 'A super-spacious, naturally lit luxury apartment located in the prestigious Shankar Nagar hub. Gated colony offering complete security, high-speed lift, kids play park, gym, and an expansive balcony with views.',
      features: ['Gated Safe Society', 'Semi-Furnished', 'High-speed Elevators', 'Rooftop Clubhouse', '24 Hours Private Water', 'Covered Parking']
    },
    {
      id: 'prop-4',
      name: 'Lush Agro Plots (Dhamtari Road)',
      type: PropertyType.AGRICULTURAL,
      location: 'Abhanpur, Dhamtari Road Corridor, near Raipur',
      price: '₹1.20 Cr',
      numericPrice: 12000000,
      area: '2.5 Acres',
      featured: true,
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      description: 'Highly fertile farm land with concrete road connectivity. Includes abundant underground sweet water, a fully equipped borewell, secure gated perimeter, and electricity supply. Ideal for developing high-end luxury farmhouses.',
      features: ['24/7 Gated Fencing', 'Equipped Borewell Included', 'Concrete Road Ingress', 'Water Resources Available', 'Fertile Soil', 'Clear Title Registry']
    },
    {
      id: 'prop-5',
      name: 'Kshitiz Industrial Park Warehouse',
      type: PropertyType.INDUSTRIAL,
      location: 'Ring Road No. 2, Industrial Corridor, Raipur',
      price: '₹3.20 Cr',
      numericPrice: 32000000,
      area: '14,500 Sq.Ft.',
      featured: false,
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      description: 'Heavy steel frame PEB industrial warehouse with 28-foot clear height, multi-dock levellers, and robust industrial concrete flooring (FM2 compliant). Exceptional accessibility for ultra-large trailer trucks.',
      features: ['28ft Clear Roof Height', 'Concrete FM2 Flooring', '4 Dock Loading Gates', 'Large Container Entry', 'Fire Safety Sprinklers', 'CCTV Secured Area']
    },
    {
      id: 'prop-6',
      name: 'Naya Raipur Executive Hub',
      type: PropertyType.COMMERCIAL,
      location: 'Capital Zone, Sector 19, Naya Raipur',
      price: '₹1.45 Cr',
      numericPrice: 14500000,
      area: '2,400 Sq.Ft.',
      featured: false,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      description: 'Fully centralized prime commercial layout located in Naya Raipur administrative sector. Premium acoustics, VRF climate control, floor-to-ceiling double insulated soundproof structural glazing, and highly efficient floor layout.',
      features: ['Glazed Modern Facade', 'Acoustic Ceiling Installed', 'Double Glazed Glass', 'Power Station Fed Grid', 'Dedicated Cafeteria Zone']
    }
  ],

  reviews: [
    {
      id: 'r-1',
      name: 'Rajesh Verma',
      location: 'Raipur',
      rating: 5,
      comment: 'Bahut professional service mili. Hume budget ke andar perfect property mil gayi, Shankar Nagar area mein. Transparency was exemplary.',
      date: '2026-05-18'
    },
    {
      id: 'r-2',
      name: 'Ankit Agrawal',
      location: 'Raipur',
      rating: 5,
      comment: 'Documentation aur deal process bahut smooth tha. Imran Ali ji himself supervised the final deed signing. Extremely trustworthy.',
      date: '2026-05-29'
    },
    {
      id: 'r-3',
      name: 'Sandeep Sharma',
      location: 'Raipur',
      rating: 5,
      comment: 'Property dikhane se lekar final registration tak full support diya. Site visits were fully arranged, saving us massive time and effort.',
      date: '2026-06-02'
    },
    {
      id: 'r-4',
      name: 'Vivek Gupta',
      location: 'Raipur',
      rating: 5,
      comment: 'Commercial property investment ke liye best guidance mila. Highly knowledgeable about government zoning and upcoming city layouts.',
      date: '2026-06-07'
    }
  ],

  galleryItems: [
    {
      id: 'gal-1',
      category: 'Residential',
      title: 'Luxury Villa Exterior',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gal-2',
      category: 'Commercial',
      title: 'Modern Retail Complex Frontage',
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gal-3',
      category: 'Agricultural',
      title: 'Secured Farm Land Layout Dhamtari Road',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gal-4',
      category: 'Industrial',
      title: 'Prefabricated Industrial Workshop PEB Structure',
      image: 'https://images.unsplash.com/photo-1530047625168-4b18fa25841d?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gal-5',
      category: 'Office Visits',
      title: 'Client Discussion Lounge at Currency Tower',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gal-6',
      category: 'Site Visits',
      title: 'Physical Survey Verification on Site',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gal-7',
      category: 'Residential',
      title: 'Gated Residential Block Raipur West',
      image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gal-8',
      category: 'Commercial',
      title: 'Sleek Corporate Board Room',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'
    }
  ],

  mapAddressQuery: 'Currency Tower VIP Road Corner Raipur Chhattisgarh India',
  mapEmbedSrc: 'https://maps.google.com/maps?q=Currency%20Tower%20VIP%20Road%20Corner%20Raipur%20Chhattisgarh%20India&t=&z=14&ie=UTF8&iwloc=&output=embed',

  seoTitle: 'SIMNANI ESTATES | Premium Real Estate Consultant Raipur',
  seoMetaDescription: 'Premium property consultancy of Raipur under leadership of Imran Ali. Directly interact with owners of verified plots, villas, and commercial projects with full mutative documentation guarantees.',
  seoKeywordsString: 'Real Estate in Raipur, Property Dealers in Raipur, Buy Property in Raipur, Sell Property in Raipur, Property Consultant in Raipur, Commercial Property Raipur, Residential Property Raipur',

  loadingLogo: '🏠',
  loadingText: 'SIMNANI ESTATES',
  loadingSubtext: 'Buy • Sell • Rent'
};
