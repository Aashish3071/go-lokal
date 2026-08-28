'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Sparkles, 
  MapPin, 
  Search, 
  Star, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Scissors, 
  User, 
  Smartphone, 
  ArrowRight,
  Palette,
  Layers,
  Building2,
  Clock,
  ShieldAlert,
  Zap
} from 'lucide-react';
import { TenantMerchant, ThemeArchetype, ServiceItem, StaffStylist } from '@/types';
import { saveTenant } from '@/data/mockStore';
import { THEMES } from '@/lib/themeEngine';

// Pre-seeded auto-discovery suggestions for realistic 1-tap onboarding
const SAMPLE_DISCOVERIES = [
  {
    name: 'Vogue & Velour Unisex Salon',
    locality: 'Koramangala 5th Block',
    city: 'Bengaluru',
    pincode: '560095',
    address: 'Near Jyoti Nivas College, 1st Cross',
    rating: 4.8,
    reviews: 178,
    category: 'unisex-salon' as const,
    defaultTheme: 'luxe-noir' as ThemeArchetype,
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
    suggestedServices: [
      { name: 'Keratin Protein Treatment', price: 3499, duration: 120, cat: 'cat-hair' },
      { name: 'Hydra Facial Cleanse', price: 1899, duration: 60, cat: 'cat-skin' },
      { name: 'Men Classic Fade & Wash', price: 399, duration: 40, cat: 'cat-hair' }
    ]
  },
  {
    name: 'Oasis Lotus Ayurvedic Spa',
    locality: 'Indiranagar 100ft Road',
    city: 'Bengaluru',
    pincode: '560038',
    address: 'Above Starbucks, 100ft Road',
    rating: 4.9,
    reviews: 215,
    category: 'luxury-spa' as const,
    defaultTheme: 'botanical-spa' as ThemeArchetype,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    suggestedServices: [
      { name: 'Kerala Abhyanga Oil Therapy', price: 2299, duration: 75, cat: 'cat-spa' },
      { name: 'Kashaya Shirodhara', price: 1999, duration: 60, cat: 'cat-spa' },
      { name: 'Herbal Detox Facial', price: 1499, duration: 45, cat: 'cat-skin' }
    ]
  },
  {
    name: 'Blade & Fade Barber Club',
    locality: 'Bandra West',
    city: 'Mumbai',
    pincode: '400050',
    address: 'Pali Hill Junction, Next to Nature Basket',
    rating: 4.7,
    reviews: 320,
    category: 'barbershop' as const,
    defaultTheme: 'vibrant-trendy' as ThemeArchetype,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
    suggestedServices: [
      { name: 'Skin Taper Fade & Razor Lineup', price: 450, duration: 35, cat: 'cat-hair' },
      { name: 'Royal Hot Towel Beard Sculpt', price: 300, duration: 25, cat: 'cat-grooming' },
      { name: 'Charcoal Face Detox', price: 650, duration: 30, cat: 'cat-skin' }
    ]
  }
];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Form State
  const [searchQuery, setSearchQuery] = useState('');
  const [businessName, setBusinessName] = useState('Glow Aesthetic Studio');
  const [locality, setLocality] = useState('Indiranagar');
  const [city, setCity] = useState('Bengaluru');
  const [pincode, setPincode] = useState('560038');
  const [fullAddress, setFullAddress] = useState('12th Main Road, Near 100ft Road');
  const [whatsappNumber, setWhatsappNumber] = useState('+91 98860 99887');
  const [googleRating, setGoogleRating] = useState(4.8);
  const [googleReviewCount, setGoogleReviewCount] = useState(156);
  const [category, setCategory] = useState<'unisex-salon' | 'luxury-spa' | 'skin-aesthetic' | 'nail-bar' | 'barbershop'>('unisex-salon');
  
  // Step 2 State
  const [services, setServices] = useState<ServiceItem[]>([
    {
      id: 'srv-1',
      name: 'Hydra Facial Glow Treatment',
      slug: 'hydra-facial',
      categoryId: 'cat-skin',
      description: 'Deep hydra-dermabrasion for blackhead extraction & glowing hydration.',
      durationMinutes: 60,
      priceInr: 1999,
      discountedPriceInr: 2499,
      genderTarget: 'unisex',
      isPopular: true
    },
    {
      id: 'srv-2',
      name: 'Precision Haircut & Scalp Wash',
      slug: 'precision-haircut',
      categoryId: 'cat-hair',
      description: 'Face-profile consultation, scalp wash & styling.',
      durationMinutes: 45,
      priceInr: 450,
      discountedPriceInr: 600,
      genderTarget: 'unisex',
      isPopular: true
    },
    {
      id: 'srv-3',
      name: 'Keratin Hair Smoothening',
      slug: 'keratin-treatment',
      categoryId: 'cat-hair',
      description: 'Protein infusion to eliminate frizz and add mirror gloss.',
      durationMinutes: 120,
      priceInr: 3499,
      genderTarget: 'unisex'
    }
  ]);
  
  const [stylists, setStylists] = useState<StaffStylist[]>([
    {
      id: 'st-1',
      name: 'Aman (Senior Stylist)',
      role: 'Hair & Beard Master',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 4.9,
      specialities: ['Keratin', 'Fade Cuts']
    },
    {
      id: 'st-2',
      name: 'Priya (Skin Expert)',
      role: 'Hydra & Bridal Specialist',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      rating: 5.0,
      specialities: ['Facials', 'Skin Peels']
    }
  ]);

  // Step 3 State
  const [selectedTheme, setSelectedTheme] = useState<ThemeArchetype>('luxe-noir');
  const [upiId, setUpiId] = useState('glowstudio@okhdfcbank');
  const [subdomain, setSubdomain] = useState('glow-aesthetic');
  const [heroBannerUrl, setHeroBannerUrl] = useState('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80');

  // Handle preset selection from Google Maps auto-discovery
  const handleSelectPreset = (preset: typeof SAMPLE_DISCOVERIES[0]) => {
    setBusinessName(preset.name);
    setLocality(preset.locality);
    setCity(preset.city);
    setPincode(preset.pincode);
    setFullAddress(preset.address);
    setGoogleRating(preset.rating);
    setGoogleReviewCount(preset.reviews);
    setCategory(preset.category);
    setSelectedTheme(preset.defaultTheme);
    setHeroBannerUrl(preset.image);
    setSubdomain(preset.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').slice(0, 20));
  };

  const handleLaunch = () => {
    const cleanSlug = subdomain.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
    
    const newTenant: TenantMerchant = {
      id: `t-${Date.now()}`,
      slug: cleanSlug || 'my-salon',
      businessName,
      tagline: `Premier ${category.replace('-', ' ')} in ${locality}, ${city}`,
      category,
      theme: selectedTheme,
      heroLayout: 'split',
      primaryColorHex: selectedTheme === 'botanical-spa' ? '#10B981' : selectedTheme === 'vibrant-trendy' ? '#6366F1' : '#D97706',
      accentColorHex: '#B45309',
      phoneNumber: whatsappNumber,
      whatsappNumber: whatsappNumber.replace(/[^0-9]/g, ''),
      upiId,
      addressLine: fullAddress,
      locality,
      landmark: `Near ${locality} Main Road`,
      city,
      pincode,
      latitude: 12.9716,
      longitude: 77.6412,
      googleRating,
      googleReviewCount,
      operatingHours: {
        open: '10:00',
        close: '21:00',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      },
      heroBannerUrl,
      galleryImages: [heroBannerUrl],
      stylists,
      categories: [
        { id: 'cat-hair', name: 'Hair Services', slug: 'hair', icon: 'Scissors' },
        { id: 'cat-skin', name: 'Skin & Facials', slug: 'skin', icon: 'Sparkles' }
      ],
      services,
      reviews: [
        {
          id: 'rev-init',
          authorName: 'Rohan Mehta',
          rating: 5,
          date: 'Just now',
          comment: `Great services at ${businessName}. Highly recommended!`,
          serviceRendered: services[0]?.name || 'Hair & Skin Care',
          verified: true
        }
      ]
    };

    saveTenant(newTenant);
    router.push(`/store/${newTenant.slug}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-4 py-3 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-black text-lg">
              G
            </div>
            <span className="font-bold text-lg text-white">GoLokal Setup</span>
          </Link>

          {/* Stepper Progress */}
          <div className="flex items-center gap-2 sm:gap-4 text-xs font-semibold">
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${currentStep === 1 ? 'bg-amber-500 text-slate-950' : currentStep > 1 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-900 text-slate-500'}`}>
              <span>1. Identity</span>
            </div>
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${currentStep === 2 ? 'bg-amber-500 text-slate-950' : currentStep > 2 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-900 text-slate-500'}`}>
              <span>2. Services</span>
            </div>
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${currentStep === 3 ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-500'}`}>
              <span>3. Theme &amp; Launch</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
        
        {/* STEP 1: IDENTITY & AUTO-DISCOVERY */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Step 1 of 3</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Find Your Business on Google
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Select your business or type details. We auto-import your photos, ratings &amp; address.
              </p>
            </div>

            {/* Quick 1-Tap Suggestions */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>1-Tap Demo Match (Click to Auto-fill):</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SAMPLE_DISCOVERIES.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 text-left transition-all group"
                  >
                    <div className="font-bold text-xs text-white group-hover:text-amber-400 truncate">
                      {preset.name}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                      📍 {preset.locality}, {preset.city}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-amber-400 mt-1.5">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{preset.rating} ({preset.reviews} reviews)</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Manual Form Fields */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Business / Salon Name
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  placeholder="e.g. Glow & Glam Salon"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Locality / Neighborhood
                  </label>
                  <input
                    type="text"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                    placeholder="e.g. Indiranagar"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                    placeholder="e.g. Bengaluru"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Full Street Address &amp; Landmark
                </label>
                <input
                  type="text"
                  value={fullAddress}
                  onChange={(e) => setFullAddress(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  placeholder="e.g. 12th Main Road, HAL 2nd Stage"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  WhatsApp Number for Instant Booking Alerts
                </label>
                <div className="flex items-center gap-2">
                  <div className="bg-slate-950 border border-slate-700 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-300">
                    🇮🇳 +91
                  </div>
                  <input
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                    placeholder="98765 43210"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  You will receive real-time booking confirmation tickets and customer messages here.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <span>Continue to Services &amp; Team</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SERVICES & PRICING */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Step 2 of 3</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Your Service Menu &amp; Stylists
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Pre-filled with popular Indian salon pricing. Adjust prices, durations or add team members.
              </p>
            </div>

            {/* Service Cards */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300">Active Services Menu:</label>
              {services.map((srv, idx) => (
                <div key={srv.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{srv.name}</h4>
                      {srv.isPopular && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{srv.description}</p>
                    <span className="text-[11px] text-slate-400 mt-1 block">⏱ {srv.durationMinutes} mins</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs text-slate-400">Price (INR)</div>
                      <div className="text-sm font-bold text-amber-400">₹{srv.priceInr}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stylists List */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-semibold text-slate-300">Stylists / Staff Members:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {stylists.map((st) => (
                  <div key={st.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={st.avatarUrl} alt={st.name} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
                    <div>
                      <div className="text-xs font-bold text-white">{st.name}</div>
                      <div className="text-[11px] text-slate-400">{st.role}</div>
                      <div className="text-[10px] text-amber-400 flex items-center gap-1 mt-0.5">
                        <Star className="w-2.5 h-2.5 fill-amber-400" /> {st.rating} Rating
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3 rounded-xl font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm flex items-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <span>Continue to Theme &amp; Launch</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: THEME ARCHETYPE & LAUNCH */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Step 3 of 3</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Pick Your Brand Archetype &amp; Launch
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Choose a distinct aesthetic so your web app stands out from other salons in {locality}.
              </p>
            </div>

            {/* Theme Archetype Selector Grid */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-amber-400" />
                <span>Select Brand Visual Identity:</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(THEMES).map(([key, config]) => {
                  const isSelected = selectedTheme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedTheme(key as ThemeArchetype)}
                      className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-amber-400 bg-amber-500/10 ring-2 ring-amber-400/20'
                          : 'border-slate-800 bg-slate-900 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-white">{config.name}</span>
                          {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{config.tagline}</p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center gap-1.5">
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                          Style: {config.archetype}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Direct UPI Payment Setup */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Your UPI ID (For Direct Payments / 0% Middleman Fee)
                </label>
                <div className="flex items-center gap-2">
                  <div className="bg-slate-950 border border-slate-700 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-300">
                    💳 UPI
                  </div>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                    placeholder="merchant@okhdfcbank"
                  />
                </div>
                <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  <span>100% of booking revenue goes directly into your bank account.</span>
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Your Web App Subdomain Handle
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={subdomain}
                    onChange={(e) => setSubdomain(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                    placeholder="my-salon"
                  />
                  <div className="bg-slate-950 border border-slate-700 px-3 py-2.5 rounded-xl text-xs font-mono text-slate-400">
                    .golokal.in
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handleLaunch}
                className="px-8 py-3.5 rounded-xl font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-base flex items-center gap-2 shadow-xl shadow-amber-500/25 transform hover:-translate-y-0.5 transition-all"
              >
                <span>🎉 Launch My Web-App Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
