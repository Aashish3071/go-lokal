'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Star, 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  Check, 
  Plus, 
  Minus, 
  X, 
  Calendar, 
  User, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  ChevronRight,
  Share2,
  Navigation
} from 'lucide-react';
import { getTenantBySlug, getLocalBookings, createBooking } from '@/data/mockStore';
import { TenantMerchant, ServiceItem, StaffStylist, AppointmentBooking } from '@/types';
import { getTheme } from '@/lib/themeEngine';
import { generateTimeSlotsForDate } from '@/lib/slotEngine';
import { generateSalonJsonLd } from '@/lib/seoGenerator';
import JsonLd from '@/components/seo/JsonLd';

export default function StorefrontPage() {
  const params = useParams();
  const router = useRouter();
  const tenantSlug = params?.tenant as string;

  const [tenant, setTenant] = useState<TenantMerchant | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  // Cart & Booking Drawer State
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3>(1); // 1: Stylist & Date/Slot, 2: Customer Info, 3: Confirmation
  
  // Slot selection state
  const [selectedStylistId, setSelectedStylistId] = useState<string>('any');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  
  // Customer details
  const [customerName, setCustomerName] = useState('');
  const [customerWhatsApp, setCustomerWhatsApp] = useState('');

  useEffect(() => {
    if (tenantSlug) {
      const found = getTenantBySlug(tenantSlug);
      if (found) {
        setTenant(found);
      }
    }
  }, [tenantSlug]);

  useEffect(() => {
    // Set default date to today (YYYY-MM-DD)
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
  }, []);

  if (!tenant) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center">
        <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mb-4" />
        <h2 className="text-xl font-bold text-white">Loading Salon Storefront...</h2>
        <p className="text-slate-400 text-xs mt-1">Fetching live menu and appointment slots</p>
      </div>
    );
  }

  const theme = getTheme(tenant.theme);
  const jsonLdData = generateSalonJsonLd(tenant);

  // Total cart calculation
  const totalAmount = selectedServices.reduce((sum, s) => sum + s.priceInr, 0);
  const totalDuration = selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0);

  // Generate dynamic date tabs (Today + Next 4 Days)
  const dateOptions = Array.from({ length: 5 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() + idx);
    const dateStr = d.toISOString().split('T')[0];
    const dayLabel = idx === 0 ? 'Today' : idx === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
    const formattedDate = d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    return { dateStr, dayLabel, formattedDate };
  });

  // Calculate available slots
  const existingBookings = getLocalBookings(tenant.slug);
  const availableSlots = generateTimeSlotsForDate(
    selectedDate,
    tenant.operatingHours,
    existingBookings,
    totalDuration || 30,
    selectedStylistId,
    tenant.isWalkInPaused
  );

  const handleToggleService = (service: ServiceItem) => {
    const exists = selectedServices.find(s => s.id === service.id);
    if (exists) {
      setSelectedServices(selectedServices.filter(s => s.id !== service.id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleConfirmBooking = () => {
    if (!customerName || !customerWhatsApp || !selectedTimeSlot) return;

    const stylistObj = tenant.stylists.find(s => s.id === selectedStylistId);
    const stylistName = stylistObj ? stylistObj.name : 'First Available Specialist';

    const newBooking: AppointmentBooking = {
      id: `bk-${Date.now()}`,
      tenantSlug: tenant.slug,
      merchantId: tenant.id,
      customerName,
      customerWhatsApp: customerWhatsApp.startsWith('+91') ? customerWhatsApp : `+91${customerWhatsApp}`,
      stylistId: selectedStylistId,
      stylistName,
      services: selectedServices.map(s => ({
        serviceId: s.id,
        name: s.name,
        price: s.priceInr,
        durationMinutes: s.durationMinutes
      })),
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      totalDurationMinutes: totalDuration,
      totalAmountInr: totalAmount,
      paymentStatus: 'PAY_AT_SALON',
      bookingStatus: 'CONFIRMED',
      createdAt: new Date().toISOString()
    };

    createBooking(newBooking);
    router.push(`/store/${tenant.slug}/booking/${newBooking.id}`);
  };

  const filteredServices = activeCategory === 'all'
    ? tenant.services
    : tenant.services.filter(s => s.categoryId === activeCategory);

  return (
    <div className={`min-h-screen ${theme.bgPage} ${theme.textPrimary} flex flex-col ${theme.fontFamilyClass} pb-28`}>
      {/* Inject Structured Data for Google Local SEO */}
      <JsonLd data={jsonLdData} />

      {/* Top Mobile Bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-black/40 border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-xs font-semibold text-white/70 hover:text-white flex items-center gap-1">
            <span>← GoLokal</span>
          </Link>
          <span className="text-white/20">|</span>
          <span className="text-xs font-bold text-white truncate max-w-[200px]">{tenant.businessName}</span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-white/80 hover:bg-white/20"
          >
            Staff Dashboard
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative">
        <div className="h-56 sm:h-72 w-full overflow-hidden relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tenant.heroBannerUrl}
            alt={tenant.businessName}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${theme.heroGradient}`} />
        </div>

        {/* Floating Salon Trust Card */}
        <div className="max-w-4xl mx-auto px-4 -mt-16 sm:-mt-20 relative z-10">
          <div className={`${theme.bgCard} ${theme.borderCard} ${theme.cardRadius} p-5 sm:p-6 border shadow-2xl`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[11px] px-2.5 py-0.5 ${theme.pillRadius} ${theme.badgeBg} ${theme.badgeText} font-semibold`}>
                    {tenant.category.toUpperCase().replace('-', ' ')}
                  </span>
                  <div className="flex items-center gap-1 bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full text-xs font-bold border border-amber-500/30">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{tenant.googleRating} ({tenant.googleReviewCount} Google Reviews)</span>
                  </div>
                </div>

                <h1 className="text-xl sm:text-3xl font-extrabold text-white mt-2">
                  {tenant.businessName}
                </h1>
                <p className={`text-xs sm:text-sm ${theme.textSecondary} mt-1`}>
                  {tenant.tagline}
                </p>

                <div className="flex items-center gap-3 text-xs text-slate-400 mt-3 flex-wrap">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{tenant.addressLine}, {tenant.locality}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1 text-emerald-400 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Open Today: {tenant.operatingHours.open} - {tenant.operatingHours.close}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex sm:flex-col gap-2 shrink-0">
                <a
                  href={`https://maps.google.com/?q=${tenant.latitude},${tenant.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors border border-white/10"
                >
                  <Navigation className="w-3.5 h-3.5 text-amber-400" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={`https://wa.me/${tenant.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-xs font-semibold text-emerald-300 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 w-full mt-8 flex-1">
        
        {/* Sticky Category Pills Navigation */}
        <div className="sticky top-14 z-20 py-2 -mx-4 px-4 bg-black/60 backdrop-blur-md border-b border-white/5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 ${theme.pillRadius} text-xs font-bold whitespace-nowrap transition-all ${
              activeCategory === 'all'
                ? `${theme.accentBg} ${theme.accentText} shadow-md`
                : 'bg-white/10 text-white/70 hover:bg-white/15'
            }`}
          >
            ✨ All Services
          </button>
          {tenant.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 ${theme.pillRadius} text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? `${theme.accentBg} ${theme.accentText} shadow-md`
                  : 'bg-white/10 text-white/70 hover:bg-white/15'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services List Grid */}
        <div className="mt-6 space-y-4">
          {filteredServices.map((service) => {
            const isSelected = selectedServices.some(s => s.id === service.id);
            return (
              <div
                key={service.id}
                className={`${theme.bgCard} ${theme.borderCard} ${theme.cardRadius} p-4 sm:p-5 border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isSelected ? 'ring-2 ring-amber-400/50 bg-amber-500/5' : ''
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-bold text-white">{service.name}</h3>
                    {service.isPopular && (
                      <span className={`text-[10px] px-2 py-0.5 ${theme.pillRadius} ${theme.badgeBg} ${theme.badgeText} font-bold`}>
                        ★ Popular
                      </span>
                    )}
                  </div>
                  
                  <p className={`text-xs ${theme.textSecondary} mt-1 leading-relaxed`}>
                    {service.description}
                  </p>

                  <div className="flex items-center gap-3 text-xs mt-3">
                    <span className="text-slate-400 flex items-center gap-1 font-mono">
                      ⏱ {service.durationMinutes} mins
                    </span>
                    <span>•</span>
                    <Link
                      href={`/store/${tenant.slug}/services/${service.slug}`}
                      className="text-amber-400 hover:underline flex items-center gap-1 font-semibold text-[11px]"
                    >
                      <span>Read SEO Details &amp; FAQs</span>
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
                  <div className="sm:text-right">
                    <div className="flex items-center gap-1.5">
                      <span className="text-lg font-black text-white">₹{service.priceInr}</span>
                      {service.discountedPriceInr && (
                        <span className="text-xs text-slate-500 line-through">₹{service.discountedPriceInr}</span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleService(service)}
                    className={`px-5 py-2.5 ${theme.pillRadius} text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-md ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                        : `${theme.accentBg} ${theme.accentText} ${theme.accentBgHover}`
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Service</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Customer Reviews Section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Verified Client Reviews</span>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-normal">
                  Google Maps Verified
                </span>
              </h2>
            </div>
            <div className="text-amber-400 text-xs font-bold flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{tenant.googleRating} / 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tenant.reviews.map((rev) => (
              <div key={rev.id} className={`${theme.bgCard} p-4 rounded-xl border border-white/10 text-xs space-y-1.5`}>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{rev.authorName}</span>
                  <div className="flex items-center text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-slate-300 italic">&ldquo;{rev.comment}&rdquo;</p>
                <div className="text-[10px] text-slate-400 pt-1 flex items-center justify-between">
                  <span>Service: {rev.serviceRendered}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Sticky Bottom Booking Bar (when services are selected) */}
      {selectedServices.length > 0 && !isDrawerOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-slate-950/90 backdrop-blur-xl border-t border-amber-500/30 animate-pulse-subtle">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-amber-300 font-semibold flex items-center gap-1">
                <span>🛒 {selectedServices.length} {selectedServices.length === 1 ? 'Service' : 'Services'}</span>
                <span>•</span>
                <span>⏱ {totalDuration} mins</span>
              </div>
              <div className="text-lg font-black text-white">
                Total: ₹{totalAmount}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsDrawerOpen(true);
                setBookingStep(1);
              }}
              className={`px-6 py-3 ${theme.pillRadius} ${theme.accentBg} ${theme.accentText} text-sm font-extrabold flex items-center gap-2 shadow-xl shadow-amber-500/30`}
            >
              <span>Select Date &amp; Slot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* INTERACTIVE BOOKING DRAWER / MODAL */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-200">
            
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                  Step {bookingStep} of 2: {bookingStep === 1 ? 'Stylist & Slot' : 'Your Contact'}
                </span>
                <h3 className="text-base font-bold text-white">
                  {bookingStep === 1 ? 'Choose Stylist & Appointment Slot' : 'Confirm Your Appointment'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="p-5 overflow-y-auto space-y-6 flex-1 text-xs">
              
              {/* STEP 1: STYLIST & SLOT */}
              {bookingStep === 1 && (
                <>
                  {/* Stylist Picker */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-2">
                      1. Select Specialist / Stylist:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedStylistId('any')}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          selectedStylistId === 'any'
                            ? 'border-amber-400 bg-amber-500/10 text-white font-bold'
                            : 'border-slate-800 bg-slate-950 text-slate-400'
                        }`}
                      >
                        <div className="text-xs text-amber-300">⚡ Any Available</div>
                        <div className="text-[10px] text-slate-400">Fastest Slot</div>
                      </button>

                      {tenant.stylists.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setSelectedStylistId(st.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            selectedStylistId === st.id
                              ? 'border-amber-400 bg-amber-500/10 text-white font-bold'
                              : 'border-slate-800 bg-slate-950 text-slate-400'
                          }`}
                        >
                          <div className="text-xs truncate">{st.name.split(' ')[0]}</div>
                          <div className="text-[10px] text-amber-400 flex items-center gap-0.5">
                            <Star className="w-2.5 h-2.5 fill-amber-400" /> {st.rating}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date Tabs */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-2">
                      2. Select Appointment Date:
                    </label>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {dateOptions.map((opt) => (
                        <button
                          key={opt.dateStr}
                          type="button"
                          onClick={() => setSelectedDate(opt.dateStr)}
                          className={`px-3 py-2 rounded-xl border text-center shrink-0 transition-all ${
                            selectedDate === opt.dateStr
                              ? 'border-amber-400 bg-amber-500 text-slate-950 font-bold'
                              : 'border-slate-800 bg-slate-950 text-slate-300'
                          }`}
                        >
                          <div className="text-[10px] uppercase">{opt.dayLabel}</div>
                          <div className="text-xs font-extrabold">{opt.formattedDate}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Slot Grid */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-2">
                      3. Available Time Slots (Total Duration: {totalDuration} mins):
                    </label>

                    {availableSlots.length === 0 ? (
                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center text-slate-400">
                        No open slots for the selected stylist/date. Please pick another date or select &quot;Any Available&quot;.
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto p-1">
                        {availableSlots.map((slot) => (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!slot.isAvailable}
                            onClick={() => setSelectedTimeSlot(slot.time)}
                            className={`py-2 px-2 rounded-lg text-xs font-mono font-bold transition-all ${
                              selectedTimeSlot === slot.time
                                ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-400/50 shadow-md'
                                : slot.isAvailable
                                ? 'bg-slate-950 border border-slate-800 text-slate-200 hover:border-amber-400/50'
                                : 'bg-slate-950/40 border border-slate-800/30 text-slate-600 line-through cursor-not-allowed'
                            }`}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* STEP 2: CUSTOMER CONTACT & ZERO-FRICTION CONFIRMATION */}
              {bookingStep === 2 && (
                <div className="space-y-4">
                  {/* Order Summary Box */}
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-slate-300 font-semibold">
                      <span>📅 Date &amp; Time:</span>
                      <span className="text-amber-300">{selectedDate} at {selectedTimeSlot}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300 font-semibold">
                      <span>👤 Specialist:</span>
                      <span>{selectedStylistId === 'any' ? 'First Available Specialist' : tenant.stylists.find(s => s.id === selectedStylistId)?.name}</span>
                    </div>
                    <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-sm font-bold text-white">
                      <span>Total Amount to Pay at Salon:</span>
                      <span className="text-amber-400">₹{totalAmount}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      WhatsApp Number (For Booking Pass &amp; Directions)
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="bg-slate-950 border border-slate-700 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-300">
                        🇮🇳 +91
                      </div>
                      <input
                        type="text"
                        value={customerWhatsApp}
                        onChange={(e) => setCustomerWhatsApp(e.target.value)}
                        placeholder="98765 43210"
                        className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Zero-friction instant booking. No advance payment required. Pay after service.</span>
                    </p>
                  </div>
                </div>
              )}

            </div>

            {/* Drawer Footer Actions */}
            <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              {bookingStep === 1 ? (
                <button
                  type="button"
                  disabled={!selectedTimeSlot}
                  onClick={() => setBookingStep(2)}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
                >
                  <span>Continue with {selectedTimeSlot || 'Select Slot'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex items-center gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => setBookingStep(1)}
                    className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={!customerName || !customerWhatsApp}
                    onClick={handleConfirmBooking}
                    className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    <span>🎉 Confirm Instant Booking</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
