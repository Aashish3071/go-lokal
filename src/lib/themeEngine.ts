import { ThemeArchetype } from '@/types';

export interface ThemeConfig {
  name: string;
  archetype: ThemeArchetype;
  bgPage: string;
  bgCard: string;
  bgCardHover: string;
  borderCard: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentBg: string;
  accentBgHover: string;
  accentText: string;
  badgeBg: string;
  badgeText: string;
  heroGradient: string;
  fontFamilyClass: string;
  cardRadius: string;
  pillRadius: string;
  tagline: string;
}

export const THEMES: Record<ThemeArchetype, ThemeConfig> = {
  'luxe-noir': {
    name: 'Luxe Noir & Gold',
    archetype: 'luxe-noir',
    bgPage: 'bg-[#0B0F19]',
    bgCard: 'bg-[#151C2C]/90 backdrop-blur-md',
    bgCardHover: 'hover:bg-[#1C263B]',
    borderCard: 'border-amber-500/20 shadow-lg shadow-black/40',
    textPrimary: 'text-white',
    textSecondary: 'text-amber-100/80',
    textMuted: 'text-slate-400',
    accentBg: 'bg-gradient-to-r from-amber-500 to-amber-600',
    accentBgHover: 'hover:from-amber-600 hover:to-amber-700',
    accentText: 'text-black font-semibold',
    badgeBg: 'bg-amber-500/10 border border-amber-500/30',
    badgeText: 'text-amber-300',
    heroGradient: 'from-amber-900/40 via-[#0B0F19]/90 to-[#0B0F19]',
    fontFamilyClass: 'font-serif',
    cardRadius: 'rounded-2xl',
    pillRadius: 'rounded-full',
    tagline: 'High-End Aesthetic & Luxury Styling'
  },
  'botanical-spa': {
    name: 'Botanical & Organic Spa',
    archetype: 'botanical-spa',
    bgPage: 'bg-[#0F2018]',
    bgCard: 'bg-[#183126]/90 backdrop-blur-md',
    bgCardHover: 'hover:bg-[#204032]',
    borderCard: 'border-emerald-500/20 shadow-md',
    textPrimary: 'text-emerald-50',
    textSecondary: 'text-emerald-200/80',
    textMuted: 'text-emerald-300/60',
    accentBg: 'bg-gradient-to-r from-emerald-500 to-teal-600',
    accentBgHover: 'hover:from-emerald-600 hover:to-teal-700',
    accentText: 'text-white font-semibold',
    badgeBg: 'bg-emerald-500/10 border border-emerald-500/30',
    badgeText: 'text-emerald-300',
    heroGradient: 'from-emerald-950/70 via-[#0F2018]/90 to-[#0F2018]',
    fontFamilyClass: 'font-sans',
    cardRadius: 'rounded-3xl',
    pillRadius: 'rounded-2xl',
    tagline: 'Holistic Wellness, Ayurvedic & Organic Rituals'
  },
  'vibrant-trendy': {
    name: 'Vibrant & Modern Studio',
    archetype: 'vibrant-trendy',
    bgPage: 'bg-[#09090B]',
    bgCard: 'bg-[#18181B]',
    bgCardHover: 'hover:bg-[#27272A]',
    borderCard: 'border-violet-500/30 shadow-lg shadow-violet-950/30',
    textPrimary: 'text-white',
    textSecondary: 'text-zinc-300',
    textMuted: 'text-zinc-500',
    accentBg: 'bg-gradient-to-r from-violet-600 via-indigo-600 to-pink-600',
    accentBgHover: 'hover:opacity-95',
    accentText: 'text-white font-bold',
    badgeBg: 'bg-violet-500/15 border border-violet-500/40',
    badgeText: 'text-violet-300',
    heroGradient: 'from-violet-950/60 via-[#09090B]/90 to-[#09090B]',
    fontFamilyClass: 'font-sans',
    cardRadius: 'rounded-xl',
    pillRadius: 'rounded-lg',
    tagline: 'Trendy Cuts, Nail Art & Urban Barbershop'
  },
  'minimalist-chic': {
    name: 'Minimalist Nordic Luxe',
    archetype: 'minimalist-chic',
    bgPage: 'bg-[#F8FAFC]',
    bgCard: 'bg-white',
    bgCardHover: 'hover:border-slate-400',
    borderCard: 'border-slate-200 shadow-sm',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-700',
    textMuted: 'text-slate-500',
    accentBg: 'bg-slate-900',
    accentBgHover: 'hover:bg-slate-800',
    accentText: 'text-white font-medium',
    badgeBg: 'bg-slate-100 border border-slate-200',
    badgeText: 'text-slate-800',
    heroGradient: 'from-slate-200/50 via-[#F8FAFC] to-[#F8FAFC]',
    fontFamilyClass: 'font-sans',
    cardRadius: 'rounded-lg',
    pillRadius: 'rounded-md',
    tagline: 'Clean, Precision & Editorial Aesthetics'
  }
};

export function getTheme(archetype: ThemeArchetype = 'luxe-noir'): ThemeConfig {
  return THEMES[archetype] || THEMES['luxe-noir'];
}
