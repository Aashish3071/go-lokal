export type ThemeArchetype = 'luxe-noir' | 'botanical-spa' | 'vibrant-trendy' | 'minimalist-chic';

export interface StaffStylist {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  rating: number;
  specialities: string[];
}

export interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  description: string;
  durationMinutes: number;
  priceInr: number;
  discountedPriceInr?: number;
  genderTarget: 'unisex' | 'men' | 'women';
  isPopular?: boolean;
  imageUrl?: string;
  benefits?: string[];
  faqs?: { question: string; answer: string }[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface OperatingHours {
  open: string;  // e.g. "10:00"
  close: string; // e.g. "21:00"
  days: string[]; // e.g. ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
}

export interface ReviewItem {
  id: string;
  authorName: string;
  rating: number;
  date: string;
  comment: string;
  serviceRendered: string;
  verified: boolean;
}

export interface TenantMerchant {
  id: string;
  slug: string; // e.g. "glow-and-glam" -> glow-and-glam.golokal.in
  businessName: string;
  tagline: string;
  category: 'unisex-salon' | 'luxury-spa' | 'skin-aesthetic' | 'nail-bar' | 'barbershop';
  theme: ThemeArchetype;
  heroLayout: 'split' | 'centered' | 'story-carousel';
  primaryColorHex: string;
  accentColorHex: string;
  phoneNumber: string;
  whatsappNumber: string;
  upiId: string;
  addressLine: string;
  locality: string;
  landmark: string;
  city: string;
  pincode: string;
  latitude: number;
  longitude: number;
  googlePlaceId?: string;
  googleRating: number;
  googleReviewCount: number;
  operatingHours: OperatingHours;
  heroBannerUrl: string;
  galleryImages: string[];
  stylists: StaffStylist[];
  categories: ServiceCategory[];
  services: ServiceItem[];
  reviews: ReviewItem[];
  customDomain?: string;
  isWalkInPaused?: boolean;
}

export type BookingStatus = 'CONFIRMED' | 'IN_CHAIR' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
export type PaymentStatus = 'PAY_AT_SALON' | 'PAID_ONLINE';

export interface AppointmentBooking {
  id: string;
  tenantSlug: string;
  merchantId: string;
  customerName: string;
  customerWhatsApp: string;
  stylistId: string; // "any" or specific ID
  stylistName: string;
  services: {
    serviceId: string;
    name: string;
    price: number;
    durationMinutes: number;
  }[];
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "14:30"
  totalDurationMinutes: number;
  totalAmountInr: number;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  createdAt: string;
  notes?: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  whatsapp: string;
  totalVisits: number;
  totalSpendInr: number;
  lastVisitDate: string;
  favoriteStylist?: string;
  notes?: string;
}
