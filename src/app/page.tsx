'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  MapPin, 
  Search, 
  Star, 
  TrendingUp, 
  Smartphone, 
  MessageSquare, 
  ShieldCheck, 
  ArrowRight, 
  Scissors, 
  Flower2, 
  Calendar,
  Layers,
  Palette
} from 'lucide-react';
import { getLocalTenants } from '@/data/mockStore';
import { TenantMerchant } from '@/types';
import { getTheme } from '@/lib/themeEngine';

export default function HomePage() {
  const [tenants, setTenants] = useState<TenantMerchant[]>([]);

  useEffect(() => {
    setTenants(getLocalTenants());
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Notification Banner */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-slate-950 px-4 py-2 text-center text-xs sm:text-sm font-semibold flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 animate-spin text-slate-950" />
        <span>India&apos;s 1st Automated Local SEO &amp; Direct Booking Engine for Salons &amp; Spas</span>
      </div>

      {/* Navigation */}
      <header className="border-b border-slate-800/80 backdrop-blur-md sticky top-0 z-40 bg-slate-950/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-amber-500/20">
              G
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-amber-300 bg-clip-text text-transparent">
              GoLokal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              Merchant Hub
            </Link>
            <Link
              href="/onboarding"
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-md shadow-amber-500/20 flex items-center gap-1.5"
            >
              <span>Get Your Salon Online</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 pb-16 px-4 sm:px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Owner.com Playbook — Adapted for Indian SMBs</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight sm:leading-tight">
          Stop paying 25% commissions. <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-orange-400 bg-clip-text text-transparent">
            Rank #1 on Google &amp; Get Direct Salon Bookings.
          </span>
        </h1>

        <p className="mt-5 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Transform your neighborhood salon, spa, or skin studio into an ultra-fast web app in 3 minutes.
          Dominate local Google searches, collect 5-star reviews on WhatsApp, and own 100% of your customer relationships.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/onboarding"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-base shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <span>Launch My Salon in 3 Minutes</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a
            href="#live-demos"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-base flex items-center justify-center gap-2 transition-colors"
          >
            <span>Explore Live Demo Salons</span>
          </a>
        </div>

        {/* Feature Pill Row */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/60">
            <div className="text-amber-400 font-bold text-sm flex items-center gap-1.5">
              <Search className="w-4 h-4" /> Programmatic SEO
            </div>
            <p className="text-xs text-slate-400 mt-1">Automated Google Rich Results for every service</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/60">
            <div className="text-emerald-400 font-bold text-sm flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> 0% Commission
            </div>
            <p className="text-xs text-slate-400 mt-1">Direct pay-at-salon &amp; UPI booking passes</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/60">
            <div className="text-violet-400 font-bold text-sm flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" /> WhatsApp Flywheel
            </div>
            <p className="text-xs text-slate-400 mt-1">Post-visit 5⭐ Google Review triggers</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/60">
            <div className="text-pink-400 font-bold text-sm flex items-center gap-1.5">
              <Palette className="w-4 h-4" /> Distinct Themes
            </div>
            <p className="text-xs text-slate-400 mt-1">4 visual archetypes so nearby salons never look alike</p>
          </div>
        </div>
      </section>

      {/* Live Demos Section (Showcasing Unique Archetypes) */}
      <section id="live-demos" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            See GoLokal in Action across Neighborhoods
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Each salon gets a unique visual identity, custom styling, and automated local Google schema tailored to its target clientele.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tenants.map((salon) => {
            const themeConfig = getTheme(salon.theme);
            return (
              <div 
                key={salon.slug}
                className="bg-slate-900/80 rounded-2xl border border-slate-800 hover:border-slate-700 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-black/50 group"
              >
                <div className="relative h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={salon.heroBannerUrl}
                    alt={salon.businessName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  {/* Archetype Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-950/80 border border-slate-700 text-slate-200 backdrop-blur-md flex items-center gap-1.5">
                    <Layers className="w-3 h-3 text-amber-400" />
                    <span>{themeConfig.name}</span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-300">
                    <div className="flex items-center gap-1 bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{salon.googleRating} ({salon.googleReviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-400">
                      <MapPin className="w-3 h-3" />
                      <span>{salon.locality}, {salon.city}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                      {salon.businessName}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {salon.tagline}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                      {salon.services.slice(0, 3).map((s) => (
                        <span key={s.id} className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {s.name} (₹{s.priceInr})
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-3 flex items-center gap-2">
                    <Link
                      href={`/store/${salon.slug}`}
                      className="flex-1 text-center py-2.5 px-3 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors"
                    >
                      Open Live PWA Web-App
                    </Link>
                    <Link
                      href={`/store/${salon.slug}/services/${salon.services[0]?.slug}`}
                      className="py-2.5 px-3 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                      title="View Programmatic SEO Landing Page"
                    >
                      SEO Page
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparison: GoLokal vs Aggregators vs WordPress */}
      <section className="py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Why Indian Salons Choose GoLokal
          </h2>
        </div>

        <div className="bg-slate-900/60 rounded-2xl border border-slate-800 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/90 text-slate-300 font-bold">
                <th className="p-4">Feature</th>
                <th className="p-4 text-amber-400 bg-amber-500/10 border-x border-amber-500/20">GoLokal Engine</th>
                <th className="p-4 text-slate-400">UrbanCompany / Aggregators</th>
                <th className="p-4 text-slate-400">Shopify / Wix / WordPress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td className="p-4 font-semibold text-white">Commission Per Booking</td>
                <td className="p-4 font-bold text-emerald-400 bg-amber-500/5 border-x border-amber-500/20">0% Direct</td>
                <td className="p-4 text-rose-400">18% – 30% Per Order</td>
                <td className="p-4">Payment gateway fee (2%)</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Local Google SEO Ranking</td>
                <td className="p-4 font-bold text-amber-400 bg-amber-500/5 border-x border-amber-500/20">Automated Rich Schema &amp; Sub-pages</td>
                <td className="p-4 text-slate-400">Ranks their app, not you</td>
                <td className="p-4 text-rose-400">Requires manual SEO &amp; ads (0 organic)</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Customer Data Ownership</td>
                <td className="p-4 font-bold text-emerald-400 bg-amber-500/5 border-x border-amber-500/20">100% (Direct WhatsApp &amp; Phone)</td>
                <td className="p-4 text-rose-400">0% (Masked numbers)</td>
                <td className="p-4">Yes, but no automated re-booking triggers</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Google Maps 5⭐ Flywheel</td>
                <td className="p-4 font-bold text-amber-400 bg-amber-500/5 border-x border-amber-500/20">Automated WhatsApp Post-Visit Trigger</td>
                <td className="p-4 text-slate-400">Reviews stay trapped in their app</td>
                <td className="p-4 text-slate-400">None</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Neighborhood Identity</td>
                <td className="p-4 font-bold text-violet-400 bg-amber-500/5 border-x border-amber-500/20">4 Distinct Brand Archetypes</td>
                <td className="p-4 text-slate-400">Standardized grid list</td>
                <td className="p-4 text-slate-400">Generic templates</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 py-8 px-4 sm:px-6 text-center text-xs text-slate-500">
        <p>© 2026 GoLokal Technologies. Built for India&apos;s Local Businesses.</p>
      </footer>
    </div>
  );
}
