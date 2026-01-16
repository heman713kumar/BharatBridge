export interface Certification {
  id: string;
  name: string;
  issuer: string;
  verified: boolean;
  type: 'quality' | 'environmental' | 'export' | 'compliance';
  iconName: string; // Mapping to Lucide icon name
}

export interface Supplier {
  id: string;
  name: string;
  location: string;
  tagline: string;
  description: string;
  foundedYear: number;
  employeeCount: string;
  businessType: 'Manufacturer' | 'Exporter' | 'Trading Company';
  msmeStatus: 'Micro' | 'Small' | 'Medium';
  verified: boolean;
  rating: number;
  reviewCount: number;
  certifications: Certification[];
  categories: string[];
  bannerImage: string;
  logo: string;
  productionCapacity: { month: string; value: number }[];
  responseRate: string;
  establishedMarket: string[];
}

export interface Product {
  id: string;
  supplierId: string;
  name: string;
  priceRange: string;
  minOrderQty: string;
  image: string;
  category: string;
  isOrganic?: boolean;
  isHandmade?: boolean;
  certifications?: string[]; // IDs of certifications applied to this product
}

export interface BuyerProfile {
  name: string;
  companyName: string;
  recentSearches: string[];
}