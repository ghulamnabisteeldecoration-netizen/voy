import { BusinessInfo, GalleryItem, ReviewItem } from '../types';

import heroBannerImg from '../assets/images/voy_hero_banner_1786293830227.jpg';
import interiorAtelierImg from '../assets/images/voy_interior_atelier_1786293847327.jpg';
import coutureGownImg from '../assets/images/voy_couture_gown_1786293863222.jpg';
import abayaCollectionImg from '../assets/images/voy_abaya_collection_1786293876965.jpg';

export const BUSINESS_INFO: BusinessInfo = {
  name: "VOY BOUTIQUE",
  tagline: "Haute Couture & Bespoke Luxury Fashion Atelier",
  description: "An exclusive luxury fashion house in the Kingdom of Bahrain, specializing in handcrafted haute couture evening wear, bespoke abayas, and fine tailored silhouettes for discerning clientele.",
  address: {
    street: "Building 142, Road 1803",
    block: "Block 218",
    city: "Muharraq / Manama",
    country: "Kingdom of Bahrain",
    formatted: "Building 142, Road 1803, Block 218, Muharraq / Manama, Kingdom of Bahrain"
  },
  coordinates: {
    lat: 26.2591261,
    lng: 50.6166576
  },
  mapsUrl: "https://maps.app.goo.gl/ccqpLxNH9F81stSTA",
  phone: "+97317294488",
  phoneFormatted: "+973 1729 4488",
  whatsapp: "+97339408822",
  email: "contact@voyboutique.com",
  website: "https://voyboutique.com",
  category: "High-End Luxury Fashion Boutique & Custom Atelier",
  rating: 4.9,
  reviewCount: 128,
  hours: [
    { day: "Saturday", time: "10:00 AM – 10:00 PM" },
    { day: "Sunday", time: "10:00 AM – 10:00 PM" },
    { day: "Monday", time: "10:00 AM – 10:00 PM" },
    { day: "Tuesday", time: "10:00 AM – 10:00 PM" },
    { day: "Wednesday", time: "10:00 AM – 10:00 PM" },
    { day: "Thursday", time: "10:00 AM – 10:00 PM" },
    { day: "Friday", time: "04:00 PM – 10:00 PM" }
  ],
  isOpenNow: true,
  landmarks: [
    "Adjacent to Muharraq Cultural Heritage Zone",
    "Near Bahrain Pearling Path Walkway",
    "10 minutes drive from Bahrain International Airport",
    "Easy access from Sheikh Hamad Causeway"
  ],
  features: [
    {
      title: "Private VIP Fitting Suite",
      description: "Dedicated personal consultation lounge for confidential bespoke styling and measurements.",
      iconName: "Sparkles"
    },
    {
      title: "French & Italian Silk Fabrics",
      description: "Hand-selected pure silk organza, French lace, and champagne velvet imported directly from European mills.",
      iconName: "Crown"
    },
    {
      title: "Bespoke Hand Embroidery",
      description: "Intricate metallic threadwork, crystals, and delicate beadwork executed by master artisans.",
      iconName: "Scissors"
    },
    {
      title: "Worldwide Express Concierge",
      description: "Insured global delivery and doorstep fitting consultations for regional royal & VIP clientele.",
      iconName: "Globe"
    }
  ]
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Grand Salon & Fashion Atelier",
    category: "interior",
    imageUrl: heroBannerImg,
    aspectRatio: "wide",
    caption: "The flagship salon at VOY Boutique featuring travertine marble flooring and champagne gold accents."
  },
  {
    id: "g2",
    title: "Haute Couture Gold Embroidered Gown",
    category: "couture",
    imageUrl: coutureGownImg,
    aspectRatio: "portrait",
    caption: "Handcrafted evening gown with intricate metallic gold embroidery and flowing silk organza."
  },
  {
    id: "g3",
    title: "Private Fitting Suite & VIP Lounge",
    category: "interior",
    imageUrl: interiorAtelierImg,
    aspectRatio: "square",
    caption: "Lush velvet seating and ambient cove lighting for individual styling sessions."
  },
  {
    id: "g4",
    title: "Bespoke Abaya & Kaftan Collection",
    category: "abayas",
    imageUrl: abayaCollectionImg,
    aspectRatio: "portrait",
    caption: "Luxury modern abaya with delicate hand-stitched champagne gold lace."
  },
  {
    id: "g5",
    title: "Handmade Silk Accessories & Clutch Bag",
    category: "accessories",
    imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "square",
    caption: "Custom handcrafted leather and velvet evening clutch with gold hardware."
  },
  {
    id: "g6",
    title: "Royal Emerald Evening Dress",
    category: "couture",
    imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "portrait",
    caption: "Tailored floor-length emerald satin dress with pleated train detail."
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: "r1",
    author: "Fatima Al-Khalifa",
    rating: 5,
    date: "2 weeks ago",
    comment: "VOY Boutique is the gold standard for haute couture in Bahrain. The attention to fabric detail, fitting precision, and personalized VIP service is unmatched!",
    verified: true,
    source: "Google Maps"
  },
  {
    id: "r2",
    author: "Sarra Mansoor",
    rating: 5,
    date: "1 month ago",
    comment: "Incredible craftsmanship on my custom evening gown. The team at VOY was so attentive and delivered pure elegance on short notice. Highly recommended!",
    verified: true,
    source: "Google Maps"
  },
  {
    id: "r3",
    author: "Noora B. Al-Hassan",
    rating: 5,
    date: "2 months ago",
    comment: "The finest luxury abayas and bespoke couture collection. Beautiful boutique atmosphere and exceptional Arabic hospitality.",
    verified: true,
    source: "Google Maps"
  },
  {
    id: "r4",
    author: "Reem Al-Mulla",
    rating: 5,
    date: "3 months ago",
    comment: "Exquisite designs! Every piece feels like a high-fashion work of art. 5-star experience from fitting to final delivery.",
    verified: true,
    source: "Google Maps"
  }
];
