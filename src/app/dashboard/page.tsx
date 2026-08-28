'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Calendar, 
  Clock, 
  Users, 
  Sparkles, 
  Star, 
  TrendingUp, 
  MessageSquare, 
  PauseCircle, 
  PlayCircle, 
  QrCode, 
  CheckCircle2, 
  XCircle, 
  ExternalLink,
  ChevronDown,
  Building2,
  RefreshCw,
  Zap,
  Phone,
  ShieldCheck
} from 'lucide-react';
import { getLocalTenants, getLocalBookings, updateBookingStatus, saveTenant } from '@/data/mockStore';
import { TenantMerchant, AppointmentBooking, BookingStatus } from '@/types';

export default function MerchantDashboardPage() {
  const [tenants, setTenants] = useState<TenantMerchant[]>([]);
  const [selectedTenantSlug, setSelectedTenantSlug] = useState<string>('glow-and-glam');
  const [bookings, setBookings] = useState<AppointmentBooking[]>([]);
  const [activeTab, setActiveTab] = useState<'schedule' | 'customers' | 'reviews' | 'qr'>('schedule');
  
  // Review Trigger Modal
  const [reviewModalBooking, setReviewModalBooking] = useState<AppointmentBooking | null>(null);

  const refreshData = () => {
    const tList = getLocalTenants();
    setTenants(tList);
    if (tList.length > 0 && !tList.some(t => t.slug === selectedTenantSlug)) {
      setSelectedTenantSlug(tList[0].slug);
    }
    setBookings(getLocalBookings(selectedTenantSlug));
  };

  useEffect(() => {
    refreshData();
  }, [selectedTenantSlug]);

  const currentTenant = tenants.find(t => t.slug === selectedTenantSlug) || tenants[0];

  const handleStatusChange = (bookingId: string, status: BookingStatus) => {
    updateBookingStatus(bookingId, status);
    setBookings(getLocalBookings(selectedTenantSlug));

    // If marked completed, prompt review trigger
    if (status === 'COMPLETED') {
      const b = bookings.find(item => item.id === bookingId);
      if (b) setReviewModalBooking(b);
    }
  };

  const handleToggleWalkInPause = () => {
    if (!currentTenant) return;
    const updated = {
      ...currentTenant,
      isWalkInPaused: !currentTenant.isWalkInPaused
    };
    saveTenant(updated);
    refreshData();
  };

  if (!currentTenant) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <h2 className="text-white font-bold">No salon found. Create one via Onboarding.</h2>
        <Link href="/onboarding" className="mt-4 px-4 py-2 bg-amber-500 rounded-lg text-slate-950 font-bold text-xs">
          Go to Onboarding
        </Link>
      </div>
    );
  }

  // Aggregate Customer Directory from bookings
  const customerMap = new Map<string, { name: string; whatsapp: string; visits: number; totalSpend: number; lastDate: string }>();
  bookings.forEach(b => {
    const key = b.customerWhatsApp;
    const existing = customerMap.get(key);
    if (existing) {
      existing.visits += 1;
      existing.totalSpend += b.totalAmountInr;
      if (b.date > existing.lastDate) existing.lastDate = b.date;
    } else {
      customerMap.set(key, {
        name: b.customerName,
        whatsapp: b.customerWhatsApp,
        visits: 1,
        totalSpend: b.totalAmountInr,
        lastDate: b.date
      });
    }
  });
  const customerList = Array.from(customerMap.values());

  const totalRevenue = bookings.filter(b => b.bookingStatus === 'COMPLETED' || b.bookingStatus === 'CONFIRMED' || b.bookingStatus === 'IN_CHAIR')
    .reduce((sum, b) => sum + b.totalAmountInr, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Top Merchant Nav */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md px-4 py-3 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-black text-lg">
                G
              </div>
              <span className="font-extrabold text-white">GoLokal Hub</span>
            </Link>

            {/* Salon Tenant Switcher */}
            <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5">
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <select
                value={selectedTenantSlug}
                onChange={(e) => setSelectedTenantSlug(e.target.value)}
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
              >
                {tenants.map(t => (
                  <option key={t.slug} value={t.slug} className="bg-slate-900 text-white">
                    {t.businessName} ({t.locality})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            {/* Walk-in Pause Toggle */}
            <button
              type="button"
              onClick={handleToggleWalkInPause}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                currentTenant.isWalkInPaused
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
              }`}
            >
              {currentTenant.isWalkInPaused ? (
                <>
                  <PauseCircle className="w-3.5 h-3.5 text-rose-400" />
                  <span>Slots Paused (Busy Walk-ins)</span>
                </>
              ) : (
                <>
                  <PlayCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Online Slots Live</span>
                </>
              )}
            </button>

            <Link
              href={`/store/${currentTenant.slug}`}
              target="_blank"
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1 shadow-md shadow-amber-500/20"
            >
              <span>Open Customer PWA</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </header>

      {/* Metric Stats Banner */}
      <div className="bg-slate-900/50 border-b border-slate-800 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-xs text-slate-400">Today&apos;s Bookings</div>
            <div className="text-xl font-extrabold text-white mt-0.5">{bookings.length} Appointments</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-xs text-slate-400">Direct Revenue (0% Comm.)</div>
            <div className="text-xl font-extrabold text-emerald-400 mt-0.5">₹{totalRevenue}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-xs text-slate-400">Google Maps Rating</div>
            <div className="text-xl font-extrabold text-amber-400 mt-0.5 flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{currentTenant.googleRating} ({currentTenant.googleReviewCount})</span>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-xs text-slate-400">Customer Retention Cycle</div>
            <div className="text-xl font-extrabold text-violet-400 mt-0.5">28-Day Nudge Active</div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 w-full flex-1 flex flex-col">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-6 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('schedule')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'schedule'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Today&apos;s Schedule ({bookings.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('customers')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'customers'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>100% First-Party CRM ({customerList.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'reviews'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Google Review Booster Flywheel</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('qr')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'qr'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>Printable Mirror/Table QR</span>
          </button>
        </div>

        {/* TAB 1: TODAY'S SCHEDULE TIMELINE */}
        {activeTab === 'schedule' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white">Live Appointment Queue</h2>
              <button
                type="button"
                onClick={refreshData}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Refresh</span>
              </button>
            </div>

            {bookings.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 text-center text-slate-400">
                No appointments booked yet for {currentTenant.businessName}. Open the customer PWA and book a demo slot!
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-center">
                        <div className="text-[10px] text-amber-400 font-bold uppercase">Time</div>
                        <div className="text-sm font-mono font-extrabold text-white">{b.timeSlot}</div>
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white">{b.customerName}</h4>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                            b.bookingStatus === 'CONFIRMED'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : b.bookingStatus === 'IN_CHAIR'
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                              : b.bookingStatus === 'COMPLETED'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-500/20 text-rose-300'
                          }`}>
                            {b.bookingStatus.replace('_', ' ')}
                          </span>
                        </div>

                        <p className="text-xs text-slate-300 mt-1">
                          {b.services.map(s => s.name).join(', ')} • <strong>Stylist: {b.stylistName}</strong>
                        </p>

                        <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1.5">
                          <span>⏱ {b.totalDurationMinutes} mins</span>
                          <span>•</span>
                          <span className="font-bold text-white">₹{b.totalAmountInr}</span>
                          <span>•</span>
                          <a
                            href={`https://wa.me/${b.customerWhatsApp.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
                          >
                            <span>WhatsApp: {b.customerWhatsApp}</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Status Toggle Actions */}
                    <div className="flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                      {b.bookingStatus === 'CONFIRMED' && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(b.id, 'IN_CHAIR')}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs"
                        >
                          Seat in Chair
                        </button>
                      )}

                      {b.bookingStatus === 'IN_CHAIR' && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(b.id, 'COMPLETED')}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20"
                        >
                          Mark Completed &amp; Trigger Review
                        </button>
                      )}

                      {b.bookingStatus === 'COMPLETED' && (
                        <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Completed
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: 100% FIRST-PARTY CUSTOMER CRM */}
        {activeTab === 'customers' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white">Your Unmasked Customer Directory</h2>
                <p className="text-xs text-slate-400">Unlike UrbanCompany or aggregators, you own 100% of phone numbers &amp; history.</p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950 text-slate-400 font-semibold">
                    <th className="p-3.5">Customer Name</th>
                    <th className="p-3.5">WhatsApp / Phone</th>
                    <th className="p-3.5">Total Visits</th>
                    <th className="p-3.5">Lifetime Spend</th>
                    <th className="p-3.5">Last Appointment</th>
                    <th className="p-3.5 text-right">Direct Outreach</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {customerList.map((c) => (
                    <tr key={c.whatsapp} className="hover:bg-slate-800/40">
                      <td className="p-3.5 font-bold text-white">{c.name}</td>
                      <td className="p-3.5 font-mono text-slate-300">{c.whatsapp}</td>
                      <td className="p-3.5 font-bold text-amber-400">{c.visits} visits</td>
                      <td className="p-3.5 font-mono font-bold text-emerald-400">₹{c.totalSpend}</td>
                      <td className="p-3.5 text-slate-400">{c.lastDate}</td>
                      <td className="p-3.5 text-right">
                        <a
                          href={`https://wa.me/${c.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20${c.name},%20we%20hope%20you%20loved%20your%20recent%20visit%20at%20${encodeURIComponent(currentTenant.businessName)}!`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30 font-semibold text-[11px] inline-flex items-center gap-1"
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>WhatsApp Nudge</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: GOOGLE REVIEW FLYWHEEL SIMULATOR */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h2 className="text-sm font-bold text-white">Owner.com Review Velocity Flywheel</h2>
              <p className="text-xs text-slate-400 mt-1">
                90 minutes after any service is completed, GoLokal automatically sends this conversational WhatsApp trigger to drive 5-star Google Maps reviews.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>WhatsApp Cloud Automation Template</span>
                <span className="text-emerald-400">Active • 94% Delivery Rate</span>
              </div>

              {/* Chat Preview */}
              <div className="bg-[#0b141a] p-4 rounded-2xl space-y-3 max-w-md">
                <div className="bg-[#1f2c34] p-3.5 rounded-2xl text-xs space-y-2 text-slate-200">
                  <p>
                    Hey Rahul! Hope you had an amazing experience at <strong>{currentTenant.businessName}</strong> today with your stylist! ✨
                  </p>
                  <p className="text-[11px] text-slate-300">
                    How would you rate your service today from 1 to 5? ⭐
                  </p>
                  <div className="flex items-center gap-1.5 pt-1">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <span key={num} className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30">
                        {num} ⭐
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#1f2c34] p-3.5 rounded-2xl text-xs space-y-2 text-slate-200 ml-4">
                  <p className="text-emerald-400 font-bold">
                    [If 5 Stars Selected]:
                  </p>
                  <p className="text-[11px] text-slate-300">
                    &ldquo;We are thrilled! Could you take 10 seconds to share your review on our Google Maps page? It helps our small business immensely!&rdquo;
                  </p>
                  <div className="bg-amber-500 text-slate-950 font-bold p-2 rounded-lg text-center text-xs">
                    🔗 Direct 1-Tap Google Review Link
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PRINTABLE TABLE/MIRROR QR CODE */}
        {activeTab === 'qr' && (
          <div className="space-y-6 max-w-xl">
            <div>
              <h2 className="text-sm font-bold text-white">Printable Salon Mirror &amp; Reception QR Standee</h2>
              <p className="text-xs text-slate-400 mt-1">
                Place this on mirrors and reception desks. Customers scan to book repeat appointments directly.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white text-slate-950 text-center space-y-4 max-w-sm mx-auto shadow-2xl border-4 border-amber-500">
              <div className="w-12 h-12 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center font-black text-2xl mx-auto">
                G
              </div>
              <div>
                <h3 className="text-lg font-black">{currentTenant.businessName}</h3>
                <p className="text-xs text-slate-600">{currentTenant.locality}, {currentTenant.city}</p>
              </div>

              <div className="w-48 h-48 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 p-3 mx-auto flex items-center justify-center">
                <QrCode className="w-36 h-36 text-slate-950" />
              </div>

              <div className="text-xs font-bold text-amber-700 bg-amber-50 py-1.5 px-3 rounded-full">
                ✨ Scan to Book Appointments Online
              </div>

              <div className="text-[10px] font-mono text-slate-400">
                https://{currentTenant.slug}.golokal.in
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Review Trigger Popup Modal */}
      {reviewModalBooking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-5 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Review Booster Triggered!</span>
              </div>
              <button
                type="button"
                onClick={() => setReviewModalBooking(null)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Appointment for <strong>{reviewModalBooking.customerName}</strong> was marked completed. 
              The automated WhatsApp 5⭐ Google Review request has been scheduled for delivery!
            </p>

            <button
              type="button"
              onClick={() => setReviewModalBooking(null)}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
            >
              Done
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
