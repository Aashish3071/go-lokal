import { TenantMerchant, AppointmentBooking, CustomerRecord } from '@/types';

export const INITIAL_TENANTS: TenantMerchant[] = [
  {
    id: 't-glow-and-glam',
    slug: 'glow-and-glam',
    businessName: 'Glow & Glam Unisex Salon',
    tagline: 'Premier Hair Styling, Hydra Facials & Aesthetic Grooming',
    category: 'unisex-salon',
    theme: 'luxe-noir',
    heroLayout: 'split',
    primaryColorHex: '#D97706',
    accentColorHex: '#B45309',
    phoneNumber: '+91 98860 12345',
    whatsappNumber: '+919886012345',
    upiId: 'glowsalon@okhdfcbank',
    addressLine: '12th Main Road, HAL 2nd Stage, Above Third Wave Coffee',
    locality: 'Indiranagar',
    landmark: 'Near 100ft Road Signal',
    city: 'Bengaluru',
    pincode: '560038',
    latitude: 12.9716,
    longitude: 77.6412,
    googlePlaceId: 'ChIJGlowIndiranagar',
    googleRating: 4.9,
    googleReviewCount: 248,
    operatingHours: {
      open: '10:00',
      close: '21:00',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    heroBannerUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80'
    ],
    stylists: [
      {
        id: 'st-aman',
        name: 'Aman Verma',
        role: 'Master Creative Stylist',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        rating: 4.9,
        specialities: ['Keratin Treatments', 'Fade Cuts', 'Beard Sculpting']
      },
      {
        id: 'st-priya',
        name: 'Priya Sundaram',
        role: 'Senior Aesthetician & Skin Expert',
        avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        rating: 5.0,
        specialities: ['Hydra Facials', 'Chemical Peels', 'Bridal Prep']
      },
      {
        id: 'st-rohit',
        name: 'Rohit Nair',
        role: 'Color & Balayage Specialist',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        rating: 4.8,
        specialities: ['Balayage', 'Global Color', 'Hair Spa']
      }
    ],
    categories: [
      { id: 'cat-hair', name: 'Hair & Styling', slug: 'hair', icon: 'Scissors' },
      { id: 'cat-skin', name: 'Skin & Facials', slug: 'skin', icon: 'Sparkles' },
      { id: 'cat-spa', name: 'Hair Rituals & Spa', slug: 'spa', icon: 'Flower' },
      { id: 'cat-grooming', name: 'Beard & Grooming', slug: 'grooming', icon: 'UserCheck' }
    ],
    services: [
      {
        id: 'srv-hydra-facial',
        name: 'Hydra Facial Glow Treatment',
        slug: 'hydra-facial',
        categoryId: 'cat-skin',
        description: '6-Step medical grade hydra-dermabrasion for blackhead extraction, antioxidant infusion & high-frequency glow.',
        durationMinutes: 60,
        priceInr: 1999,
        discountedPriceInr: 2499,
        genderTarget: 'unisex',
        isPopular: true,
        imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',
        benefits: ['Deep pore extraction', 'Instant glass-skin glow', 'Hydration boost with hyaluronic acid'],
        faqs: [
          { question: 'Is there any downtime after the Hydra Facial?', answer: 'Zero downtime! You get instant radiant skin and can wear makeup or attend events immediately.' },
          { question: 'How long does the glow last?', answer: 'Results typically last 3 to 4 weeks, with compounding benefits across monthly sessions.' }
        ]
      },
      {
        id: 'srv-keratin',
        name: 'Keratin Protein Hair Smoothening',
        slug: 'keratin-treatment',
        categoryId: 'cat-hair',
        description: 'Formaldehyde-free salon grade Brazilian protein infusion to eliminate 95% frizz and lock in mirror shine.',
        durationMinutes: 120,
        priceInr: 3499,
        discountedPriceInr: 4500,
        genderTarget: 'unisex',
        isPopular: true,
        imageUrl: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=600&q=80',
        benefits: ['Eliminates 95% humidity frizz', 'Silky wash-and-go hair', 'Lasts up to 4 months']
      },
      {
        id: 'srv-precision-haircut',
        name: 'Master Stylist Haircut & Deep Wash',
        slug: 'precision-haircut',
        categoryId: 'cat-hair',
        description: 'Face-profile consultation, deep tea tree scalp shampoo, precision cut, and blow-dry styling.',
        durationMinutes: 45,
        priceInr: 450,
        discountedPriceInr: 600,
        genderTarget: 'unisex',
        isPopular: true,
        imageUrl: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80',
        benefits: ['Personalized consultation', 'Scalp detox wash included', 'Styling tips for daily hold']
      },
      {
        id: 'srv-moroccan-spa',
        name: 'Moroccan Argan Oil Hair Spa',
        slug: 'moroccan-argan-spa',
        categoryId: 'cat-spa',
        description: 'Intense moisture therapy with pure Moroccan argan elixir and 20-minute relaxing neck & shoulder acupressure.',
        durationMinutes: 50,
        priceInr: 1299,
        genderTarget: 'unisex',
        imageUrl: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'srv-royal-beard',
        name: 'Royal Beard Sculpt & Hot Towel Steam',
        slug: 'royal-beard-sculpt',
        categoryId: 'cat-grooming',
        description: 'Straight razor line definition, eucalyptus hot steam wrap, organic cedarwood conditioning balm massage.',
        durationMinutes: 30,
        priceInr: 300,
        genderTarget: 'men',
        imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80'
      }
    ],
    reviews: [
      {
        id: 'rev-1',
        authorName: 'Sneha Rao',
        rating: 5,
        date: '2 days ago',
        comment: 'Booked directly via their GoLokal link! No waiting time. Aman did an incredible job with the Keratin treatment.',
        serviceRendered: 'Keratin Protein Smoothening',
        verified: true
      },
      {
        id: 'rev-2',
        authorName: 'Vikram Malhotra',
        rating: 5,
        date: 'Last week',
        comment: 'Priya is the best skin specialist in Indiranagar. The Hydra facial results were instant. Love the seamless booking experience.',
        serviceRendered: 'Hydra Facial Glow Treatment',
        verified: true
      }
    ]
  },
  {
    id: 't-ayur-sattva',
    slug: 'ayur-sattva',
    businessName: 'Ayur Sattva Wellness & Organic Spa',
    tagline: 'Authentic Kerala Ayurvedic Therapies, Stress Relief & Herbal Care',
    category: 'luxury-spa',
    theme: 'botanical-spa',
    heroLayout: 'story-carousel',
    primaryColorHex: '#10B981',
    accentColorHex: '#059669',
    phoneNumber: '+91 97410 54321',
    whatsappNumber: '+919741054321',
    upiId: 'ayursattva@okaxis',
    addressLine: '80 Feet Road, 4th Block, Near Wipro Park',
    locality: 'Koramangala',
    landmark: 'Opposite Sony World Signal',
    city: 'Bengaluru',
    pincode: '560034',
    latitude: 12.9352,
    longitude: 77.6245,
    googleRating: 4.8,
    googleReviewCount: 189,
    operatingHours: {
      open: '09:00',
      close: '20:30',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    heroBannerUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=600&q=80'
    ],
    stylists: [
      {
        id: 'st-dr-meera',
        name: 'Dr. Meera Nair (BAMS)',
        role: 'Chief Ayurvedic Practitioner',
        avatarUrl: 'https://images.unsplash.com/photo-1594824813689-536c4b260905?auto=format&fit=crop&w=300&q=80',
        rating: 5.0,
        specialities: ['Abhyanga Therapy', 'Shirodhara', 'Dosha Consultation']
      },
      {
        id: 'st-suresh',
        name: 'Suresh Kumar',
        role: 'Senior Panchakarma Therapist',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        rating: 4.8,
        specialities: ['Deep Tissue De-stress', 'Potli Massage']
      }
    ],
    categories: [
      { id: 'cat-massages', name: 'Ayurvedic Body Rituals', slug: 'ayurveda', icon: 'Flower' },
      { id: 'cat-shirodhara', name: 'Mind & De-stress', slug: 'shirodhara', icon: 'Sparkles' }
    ],
    services: [
      {
        id: 'srv-abhyanga',
        name: 'Authentic 4-Hand Abhyanga Massage',
        slug: 'abhyanga-massage',
        categoryId: 'cat-massages',
        description: 'Synchronized warm medicinal herbal oil body massage by two certified therapists followed by herbal steam bath.',
        durationMinutes: 75,
        priceInr: 2499,
        genderTarget: 'unisex',
        isPopular: true,
        imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 'srv-shirodhara',
        name: 'Kashaya Shirodhara for Sleep & Anxiety',
        slug: 'shirodhara-therapy',
        categoryId: 'cat-shirodhara',
        description: 'Continuous rhythmic pouring of warm medicated herbal oil on the forehead third-eye point to melt nervous tension.',
        durationMinutes: 60,
        priceInr: 2199,
        genderTarget: 'unisex',
        isPopular: true,
        imageUrl: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=600&q=80'
      }
    ],
    reviews: [
      {
        id: 'rev-ayur-1',
        authorName: 'Ananya Deshmukh',
        rating: 5,
        date: '3 days ago',
        comment: 'Peaceful oasis in the middle of Koramangala. The Shirodhara was deeply relaxing.',
        serviceRendered: 'Kashaya Shirodhara',
        verified: true
      }
    ]
  },
  {
    id: 't-urban-cut',
    slug: 'urban-cut',
    businessName: 'Urban Cut & Color Barbershop',
    tagline: 'Modern Fades, Textured Crops & Street Culture Grooming',
    category: 'barbershop',
    theme: 'vibrant-trendy',
    heroLayout: 'centered',
    primaryColorHex: '#6366F1',
    accentColorHex: '#4F46E5',
    phoneNumber: '+91 98200 87654',
    whatsappNumber: '+919820087654',
    upiId: 'urbancut@okicici',
    addressLine: 'Hill Road, Near Elco Market',
    locality: 'Bandra West',
    landmark: 'Opposite Bandra Police Station',
    city: 'Mumbai',
    pincode: '400050',
    latitude: 19.0596,
    longitude: 72.8295,
    googleRating: 4.7,
    googleReviewCount: 312,
    operatingHours: {
      open: '10:30',
      close: '21:30',
      days: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    heroBannerUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80'
    ],
    stylists: [
      {
        id: 'st-danny',
        name: 'Danny D\'Souza',
        role: 'Master Fade Artist',
        avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
        rating: 4.9,
        specialities: ['Skin Fades', 'Textured Crop', 'Custom Hair Tattoos']
      }
    ],
    categories: [
      { id: 'cat-cuts', name: 'Urban Cuts', slug: 'cuts', icon: 'Scissors' }
    ],
    services: [
      {
        id: 'srv-fade-art',
        name: 'Signature Skin Fade & Hot Lather Shave',
        slug: 'signature-skin-fade',
        categoryId: 'cat-cuts',
        description: 'Zero-gap clipper taper fade with straight razor lineup and matte clay texturizing.',
        durationMinutes: 40,
        priceInr: 500,
        genderTarget: 'men',
        isPopular: true,
        imageUrl: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80'
      }
    ],
    reviews: [
      {
        id: 'rev-uc-1',
        authorName: 'Karan Mehra',
        rating: 5,
        date: 'Yesterday',
        comment: 'Best fade in Bandra hands down! Fast booking directly from WhatsApp.',
        serviceRendered: 'Signature Skin Fade',
        verified: true
      }
    ]
  }
];

export const INITIAL_BOOKINGS: AppointmentBooking[] = [
  {
    id: 'bk-101',
    tenantSlug: 'glow-and-glam',
    merchantId: 't-glow-and-glam',
    customerName: 'Rahul Sharma',
    customerWhatsApp: '+919876543210',
    stylistId: 'st-aman',
    stylistName: 'Aman Verma',
    services: [
      { serviceId: 'srv-precision-haircut', name: 'Master Stylist Haircut & Deep Wash', price: 450, durationMinutes: 45 }
    ],
    date: '2026-08-29',
    timeSlot: '11:15',
    totalDurationMinutes: 45,
    totalAmountInr: 450,
    paymentStatus: 'PAY_AT_SALON',
    bookingStatus: 'CONFIRMED',
    createdAt: '2026-08-28T18:00:00Z'
  },
  {
    id: 'bk-102',
    tenantSlug: 'glow-and-glam',
    merchantId: 't-glow-and-glam',
    customerName: 'Pooja Hegde',
    customerWhatsApp: '+919811122233',
    stylistId: 'st-priya',
    stylistName: 'Priya Sundaram',
    services: [
      { serviceId: 'srv-hydra-facial', name: 'Hydra Facial Glow Treatment', price: 1999, durationMinutes: 60 }
    ],
    date: '2026-08-29',
    timeSlot: '14:30',
    totalDurationMinutes: 60,
    totalAmountInr: 1999,
    paymentStatus: 'PAY_AT_SALON',
    bookingStatus: 'IN_CHAIR',
    createdAt: '2026-08-28T19:30:00Z'
  }
];

// Helper Functions with LocalStorage Fallback for real-time reactivity
export function getLocalTenants(): TenantMerchant[] {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('golokal_tenants');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge with initial to ensure default ones exist
        const map = new Map<string, TenantMerchant>();
        INITIAL_TENANTS.forEach(t => map.set(t.slug, t));
        parsed.forEach((t: TenantMerchant) => map.set(t.slug, t));
        return Array.from(map.values());
      } catch (e) {
        console.error('Failed to parse local tenants', e);
      }
    }
  }
  return INITIAL_TENANTS;
}

export function getTenantBySlug(slug: string): TenantMerchant | undefined {
  const tenants = getLocalTenants();
  return tenants.find(t => t.slug === slug);
}

export function saveTenant(tenant: TenantMerchant): void {
  if (typeof window !== 'undefined') {
    const tenants = getLocalTenants();
    const index = tenants.findIndex(t => t.slug === tenant.slug);
    if (index >= 0) {
      tenants[index] = tenant;
    } else {
      tenants.push(tenant);
    }
    localStorage.setItem('golokal_tenants', JSON.stringify(tenants));
  }
}

export function getLocalBookings(tenantSlug?: string): AppointmentBooking[] {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('golokal_bookings');
    let list = INITIAL_BOOKINGS;
    if (saved) {
      try {
        list = JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse local bookings', e);
      }
    }
    if (tenantSlug) {
      return list.filter(b => b.tenantSlug === tenantSlug);
    }
    return list;
  }
  return tenantSlug ? INITIAL_BOOKINGS.filter(b => b.tenantSlug === tenantSlug) : INITIAL_BOOKINGS;
}

export function createBooking(booking: AppointmentBooking): void {
  if (typeof window !== 'undefined') {
    const bookings = getLocalBookings();
    bookings.unshift(booking);
    localStorage.setItem('golokal_bookings', JSON.stringify(bookings));
  }
}

export function updateBookingStatus(bookingId: string, status: AppointmentBooking['bookingStatus']): void {
  if (typeof window !== 'undefined') {
    const bookings = getLocalBookings();
    const target = bookings.find(b => b.id === bookingId);
    if (target) {
      target.bookingStatus = status;
      localStorage.setItem('golokal_bookings', JSON.stringify(bookings));
    }
  }
}
