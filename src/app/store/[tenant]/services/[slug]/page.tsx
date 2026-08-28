'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Star, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  ArrowLeft, 
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Share2,
  Calendar
} from 'lucide-react';
import { getTenantBySlug } from '@/data/mockStore';
import { TenantMerchant, ServiceItem } from '@/types';
import { getTheme } from '@/lib/themeEngine';
import { generateServiceJsonLd } from '@/lib/seoGenerator';
import JsonLd from '@/components/seo/JsonLd';

export default function ServiceSeoPage() {
  const params = useParams();
  const router = useRouter();
  const tenantSlug = params?.tenant as string;
  const serviceSlug = params?.slug as string;

  const [tenant, setTenant] = useState<TenantMerchant | null>(null);
  const [service, setService] = useState<ServiceItem | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (tenantSlug) {
      const found = getTenantBySlug(tenantSlug);
      if (found) {
        setTenant(found);
        const srv = found.services.find(s => s.slug === serviceSlug) || found.services[0];
        setService(srv);
      }
    }
  }, [tenantSlug, serviceSlug]);

  if (!tenant || !service) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center">
        <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mb-4" />
        <h2 className="text-xl font-bold text-white">Loading Service SEO Page...</h2>
      </div>
    );
  }

  const theme = getTheme(tenant.theme);
  const jsonLdData = generateServiceJsonLd(tenant, service);

  const handleBookNow = () => {
    router.push(`/store/${tenant.slug}`);
  };

  return (
    <div className={`min-h-screen ${theme.bgPage} ${theme.textPrimary} flex flex-col font-sans`}>
      {/* Inject Google SEO Rich Results Schema */}
      <JsonLd data={jsonLdData} />

      {/* Top Breadcrumbs */}
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-md px-4 py-3 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href={`/store/${tenant.slug}`}
            className="flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span>Back to {tenant.businessName}</span>
          </Link>
          <div className="text-[11px] text-slate-400">
            SEO Verified • Google Local Pack
          </div>
        </div>
      </header>

      {/* Hero Service Section */}
      <main className="max-w-4xl mx-auto px-4 py-8 w-full flex-1 space-y-8">
        
        {/* Title & Location Header */}
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 font-semibold">
              📍 {tenant.locality}, {tenant.city}
            </span>
            <div className="flex items-center gap-1 bg-slate-900 border border-slate-700 px-2 py-0.5 rounded-full text-xs text-amber-400 font-bold">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{tenant.googleRating} ({tenant.googleReviewCount} Google Reviews)</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {service.name} in {tenant.locality}, {tenant.city}
          </h1>

          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Provided by <strong className="text-white">{tenant.businessName}</strong> • {tenant.addressLine}
          </p>
        </div>

        {/* Pricing & Booking Card */}
        <div className={`${theme.bgCard} ${theme.borderCard} rounded-2xl p-6 border shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6`}>
          <div>
            <div className="text-xs text-slate-400">Service Fee (Zero Middleman Commission)</div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-black text-white">₹{service.priceInr}</span>
              {service.discountedPriceInr && (
                <span className="text-sm text-slate-500 line-through">₹{service.discountedPriceInr}</span>
              )}
            </div>
            <div className="text-xs text-emerald-400 font-medium flex items-center gap-1 mt-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>Duration: ~{service.durationMinutes} Minutes</span>
              <span>•</span>
              <span>Pay at Salon Available</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleBookNow}
            className={`px-8 py-3.5 ${theme.pillRadius} ${theme.accentBg} ${theme.accentText} text-sm font-extrabold flex items-center justify-center gap-2 shadow-xl shadow-amber-500/30 transform hover:-translate-y-0.5 transition-all`}
          >
            <span>Book This Service Slot</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Service Overview & Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>What&apos;s Included</span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {service.description}
            </p>

            {service.benefits && (
              <div className="space-y-2 pt-2">
                {service.benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10 h-64">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={service.imageUrl || tenant.heroBannerUrl}
              alt={service.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* SEO FAQ Section */}
        {service.faqs && service.faqs.length > 0 && (
          <div className="space-y-4 pt-6 border-t border-white/10">
            <h2 className="text-lg font-bold text-white">
              Frequently Asked Questions (FAQs)
            </h2>

            <div className="space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-slate-900/60 border border-slate-800 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-white hover:text-amber-400"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 shrink-0 text-amber-400" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                    </button>
                    {isOpen && (
                      <div className="p-4 pt-0 text-xs text-slate-300 leading-relaxed border-t border-slate-800/40">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
