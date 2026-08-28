'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  MessageCircle, 
  Navigation, 
  QrCode, 
  Sparkles, 
  ArrowLeft,
  Share2,
  Copy,
  Check
} from 'lucide-react';
import { getTenantBySlug, getLocalBookings } from '@/data/mockStore';
import { TenantMerchant, AppointmentBooking } from '@/types';
import { getTheme } from '@/lib/themeEngine';

export default function BookingPassPage() {
  const params = useParams();
  const tenantSlug = params?.tenant as string;
  const bookingId = params?.id as string;

  const [tenant, setTenant] = useState<TenantMerchant | null>(null);
  const [booking, setBooking] = useState<AppointmentBooking | null>(null);
  const [copied, setCopied] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);

  useEffect(() => {
    if (tenantSlug) {
      const foundTenant = getTenantBySlug(tenantSlug);
      if (foundTenant) setTenant(foundTenant);
    }
    if (bookingId) {
      const bookings = getLocalBookings(tenantSlug);
      const foundBooking = bookings.find(b => b.id === bookingId) || bookings[0];
      if (foundBooking) setBooking(foundBooking);
    }
  }, [tenantSlug, bookingId]);

  if (!tenant || !booking) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center">
        <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mb-4" />
        <h2 className="text-xl font-bold text-white">Loading Booking Pass...</h2>
      </div>
    );
  }

  const theme = getTheme(tenant.theme);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`min-h-screen ${theme.bgPage} ${theme.textPrimary} flex flex-col font-sans pb-16`}>
      {/* Header */}
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-md px-4 py-3 sticky top-0 z-30">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <Link
            href={`/store/${tenant.slug}`}
            className="flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span>Storefront</span>
          </Link>
          <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Booking Confirmed</span>
          </div>
        </div>
      </header>

      {/* Main Pass Container */}
      <main className="max-w-md mx-auto px-4 py-6 w-full space-y-6">
        
        {/* Success Banner */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            Appointment Confirmed!
          </h1>
          <p className="text-xs text-slate-400">
            A confirmation ticket has been dispatched to your WhatsApp number.
          </p>
        </div>

        {/* Digital Boarding Pass */}
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl relative">
          
          {/* Salon Info Header */}
          <div className="p-5 bg-gradient-to-r from-amber-950/60 to-slate-950 border-b border-dashed border-amber-500/30">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">
                GoLokal Verified Pass
              </span>
              <span className="text-[11px] font-mono font-bold text-slate-400">
                #{booking.id.toUpperCase().slice(-6)}
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-white mt-1">
              {tenant.businessName}
            </h2>
            <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-amber-400" />
              <span>{tenant.addressLine}, {tenant.locality}</span>
            </div>
          </div>

          {/* Notch dividers for pass effect */}
          <div className="relative flex items-center justify-between px-4 -mt-3 -mb-3 z-10">
            <div className="w-6 h-6 rounded-full bg-slate-950 -ml-7 border-r border-amber-500/30" />
            <div className="w-6 h-6 rounded-full bg-slate-950 -mr-7 border-l border-amber-500/30" />
          </div>

          {/* Ticket Details Body */}
          <div className="p-5 space-y-4 pt-6">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Appointment Date</div>
                <div className="font-extrabold text-white text-sm mt-0.5 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>{booking.date}</span>
                </div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Time Slot</div>
                <div className="font-extrabold text-amber-300 text-sm mt-0.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{booking.timeSlot}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs pt-2 border-t border-slate-800">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Customer</div>
                <div className="font-bold text-white mt-0.5">{booking.customerName}</div>
                <div className="text-[10px] text-slate-400">{booking.customerWhatsApp}</div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Stylist / Specialist</div>
                <div className="font-bold text-amber-300 mt-0.5">{booking.stylistName}</div>
              </div>
            </div>

            {/* Booked Services */}
            <div className="pt-2 border-t border-slate-800 text-xs">
              <div className="text-[10px] text-slate-400 uppercase font-semibold mb-1">Services Booked</div>
              {booking.services.map((s, idx) => (
                <div key={idx} className="flex items-center justify-between text-slate-300 py-0.5">
                  <span>{s.name} ({s.durationMinutes}m)</span>
                  <span className="font-bold text-white">₹{s.price}</span>
                </div>
              ))}
              <div className="border-t border-slate-800 mt-2 pt-2 flex items-center justify-between text-sm font-extrabold text-white">
                <span>Total (Pay at Salon):</span>
                <span className="text-amber-400 font-mono">₹{booking.totalAmountInr}</span>
              </div>
            </div>

            {/* Simulated QR Code for Salon Check-In */}
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-white flex items-center gap-1">
                  <QrCode className="w-3.5 h-3.5 text-amber-400" />
                  <span>Salon Check-in Pass</span>
                </div>
                <div className="text-[10px] text-slate-400">Show this screen upon arrival</div>
              </div>
              <div className="w-12 h-12 bg-white rounded-lg p-1 flex items-center justify-center">
                <QrCode className="w-10 h-10 text-slate-950" />
              </div>
            </div>

          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setShowWhatsAppModal(true)}
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
          >
            <MessageCircle className="w-4 h-4" />
            <span>View Simulated WhatsApp Notification Pass</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={`https://maps.google.com/?q=${tenant.latitude},${tenant.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 text-center"
            >
              <Navigation className="w-3.5 h-3.5 text-amber-400" />
              <span>Get Directions</span>
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="py-3 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied!' : 'Copy Pass Link'}</span>
            </button>
          </div>
        </div>

      </main>

      {/* Simulated WhatsApp Notification Dialog */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0b141a] text-white w-full max-w-sm rounded-3xl p-5 border border-emerald-500/30 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-emerald-950">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">WhatsApp Cloud Trigger</h4>
                  <p className="text-[10px] text-emerald-400">Sent to {booking.customerWhatsApp}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowWhatsAppModal(false)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {/* Chat Bubble Simulation */}
            <div className="bg-[#1f2c34] p-3.5 rounded-2xl rounded-tl-none text-xs space-y-2 text-slate-200">
              <p>
                🎉 <strong>Appointment Confirmed at {tenant.businessName}!</strong>
              </p>
              <p className="text-[11px] text-slate-300">
                Hi {booking.customerName}, your appointment for <strong>{booking.services.map(s => s.name).join(', ')}</strong> with <strong>{booking.stylistName}</strong> is locked.
              </p>
              <div className="bg-black/30 p-2 rounded-lg text-[11px] font-mono">
                📅 Date: {booking.date}<br />
                🕒 Time: {booking.timeSlot}<br />
                📍 {tenant.addressLine}, {tenant.locality}<br />
                💰 Total: ₹{booking.totalAmountInr} (Pay at Salon)
              </div>
              <div className="pt-1 text-[10px] text-emerald-400">
                ⭐ Need to reschedule? Just reply to this message!
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowWhatsAppModal(false)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
