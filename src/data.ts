/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property, PropertyType, Review, Service } from './types';

export const BUSINESS_INFO = {
  name: 'BEST PROPERTY DEALS',
  consultant: 'Thakur Rupendra Singh',
  title: 'Founder & Principal Property Consultant',
  phone: '+91 75999 99317',
  phoneRaw: '+917599999317',
  address: 'Kamal Vihar, Sector 5, Canal Road, Raipur, Chhattisgarh 492001',
  operatingArea: 'Raipur, Chhattisgarh',
  businessHours: 'Open Until 7:00 PM',
  whatsappUrl: 'https://wa.me/917599999317?text=Hello%20Best%20Property%20Deals,%20I%20am%20interested%20in%20a%20property.',
  tags: ['Real Estate in Raipur', 'Property Dealers in Raipur', 'Buy Property in Raipur', 'Sell Property in Raipur', 'Property Consultant in Raipur', 'Commercial Property Raipur', 'Residential Property Raipur']
};

export const INSTANT_TRUST_BADGES = [
  { id: 'b1', text: 'Verified Property Consultant' },
  { id: 'b2', text: 'Quick Response' },
  { id: 'b3', text: 'Trusted Local Expert' },
  { id: 'b4', text: '5 Star Rated Service' },
  { id: 'b5', text: 'Property Investment Specialist' },
  { id: 'b6', text: 'End-to-End Assistance' }
];

export const PROPERTIES: Property[] = [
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
    name: 'Kamal Vihar Elite Offices',
    type: PropertyType.COMMERCIAL,
    location: 'Sector 5, Canal Road, Kamal Vihar, Raipur',
    price: '₹1.80 Cr',
    numericPrice: 18000000,
    area: '3,200 Sq.Ft.',
    featured: true,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    description: 'A premium, grade-A corporate showroom and office space featuring a 40-foot wide frontage facing the busy main Canal Road. Excellent footfall and high-end glass elevation design, perfect for clinics, banks, or franchise outlets.',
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
];

export const SERVICES: Service[] = [
  {
    id: 's-1',
    title: 'Residential Properties',
    description: 'Premium plots, independent luxury bungalows, 3/4 BHK grand villas, and spacious gated apartments tailored to modern requirements.',
    iconName: 'Home'
  },
  {
    id: 's-2',
    title: 'Commercial Properties',
    description: 'Sought-after high frontage showrooms, modern business offices, retail stores, and premium commercial malls along Central Raipur and Canal Road.',
    iconName: 'Building'
  },
  {
    id: 's-3',
    title: 'Agricultural Land',
    description: 'Prime, fertile agricultural properties, farm plots, and tranquil farmhouse retreats across Dhamtari Road, Raipur-Bhilai highway and suburbs.',
    iconName: 'Leaf'
  },
  {
    id: 's-4',
    title: 'Industrial Spaces',
    description: 'Ample industrial plots, manufacturing yards, heavy-machinery workspace corridors, and plant locations in secure zoning limits.',
    iconName: 'Factory'
  },
  {
    id: 's-5',
    title: 'Warehouses',
    description: 'PEB structured logistical storage solutions, customized cold storages, distribution hubs, and high-height warehouses across Raipur Ring Roads.',
    iconName: 'Container'
  },
  {
    id: 's-6',
    title: 'Construction Assistance',
    description: 'Comprehensive, reliable references and expert management for luxury home building, layout mappings, materials sourcing, and legal clearances.',
    iconName: 'Hammer'
  },
  {
    id: 's-7',
    title: 'Investment Consultancy',
    description: 'High-yield real estate asset allocations, market analytics reports, appreciation predictions, and safe long-term property portfolios in Chhattisgarh.',
    iconName: 'BarChart'
  },
  {
    id: 's-8',
    title: 'Property Valuation',
    description: 'Precise, objective valuation and market-rate analysis of properties based on localized parameters and municipal trends.',
    iconName: 'DollarSign'
  }
];

export const WHY_CHOOSE_US_POINTS = [
  { id: 'w-1', title: 'Verified Listings Only', description: 'Strict verification of ownership titles, clearance statuses, and survey maps before displaying.' },
  { id: 'w-2', title: 'Raipur Market Expertise', description: 'Deep, multi-decade understanding of local trends, circle rates, and fast-growing development corridors.' },
  { id: 'w-3', title: 'Transparent Deals', description: 'Superb legal compliance without hidden charges, direct owner-buyer meetings, and honest negotiations.' },
  { id: 'w-4', title: 'Quick & Honest Response', description: 'Active WhatsApp and cellular lines with 24-hour turnaround for all inquiries and details.' },
  { id: 'w-5', title: 'Free Site Visit Assistance', description: 'Free, professional guided site visits in air-conditioned vehicles for property review.' },
  { id: 'w-6', title: 'Documentation Support', description: 'A to Z help with registry, stamp duty calculations, municipal transfers, and property mutation steps.' },
  { id: 'w-7', title: 'Sound Investment Guidance', description: 'Consulting that prevents investments from getting stuck in litigation or non-appreciating corridors.' },
  { id: 'w-8', title: 'Unmatched Customer Satisfaction', description: 'Over 300+ families and business owners successfully settled with exemplary reviews.' }
];

export const REVIEWS: Review[] = [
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
    comment: 'Documentation aur deal process bahut smooth tha. Thakur Rupendra Singh ji himself supervised the final deed signing. Extremely trustworthy.',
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
];

export const GALLERY_ITEMS = [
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
    title: 'Client Discussion Lounge at Kamal Vihar',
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
];
