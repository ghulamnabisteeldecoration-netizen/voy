export interface BusinessInfo {
  name: string;
  tagline: string;
  description: string;
  address: {
    street: string;
    block: string;
    city: string;
    country: string;
    formatted: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  mapsUrl: string;
  phone: string;
  phoneFormatted: string;
  whatsapp: string;
  email: string;
  website: string;
  category: string;
  rating: number;
  reviewCount: number;
  hours: {
    day: string;
    time: string;
  }[];
  isOpenNow: boolean;
  landmarks: string[];
  features: {
    title: string;
    description: string;
    iconName: string;
  }[];
}

export interface ReviewItem {
  id: string;
  author: string;
  avatarUrl?: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  source: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'couture' | 'abayas' | 'interior' | 'accessories' | 'all';
  imageUrl: string;
  aspectRatio: 'square' | 'portrait' | 'wide';
  caption: string;
}

export interface AppointmentData {
  name: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  serviceType: string;
  notes?: string;
}
