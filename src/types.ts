/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum PropertyType {
  RESIDENTIAL = 'Residential',
  COMMERCIAL = 'Commercial',
  AGRICULTURAL = 'Agricultural',
  INDUSTRIAL = 'Industrial',
}

export interface Property {
  id: string;
  name: string;
  type: PropertyType;
  location: string;
  price: string;
  numericPrice: number; // for sorting/filtering
  area: string;
  beds?: number;
  baths?: number;
  featured: boolean;
  image: string;
  description: string;
  features: string[];
  frontage?: string;
  depth?: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BuyLead {
  id: string;
  fullName: string;
  phone: string;
  propertyType: string;
  preferredLocation: string;
  budgetRange: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'deal_closed' | 'archived';
}

export interface SellLead {
  id: string;
  fullName: string;
  phone: string;
  mapLocationLink: string;
  propertyType: string;
  propertySize: string;
  frontage: string;
  depth: string;
  expectedPrice: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'deal_closed' | 'archived';
}

export interface ContactLead {
  id: string;
  fullName: string;
  phone: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'archived';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
