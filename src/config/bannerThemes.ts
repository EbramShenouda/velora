/**
 * VELORA - Dynamic Top-Section Themes synchronized with the active Top Announcement Banner
 */

import { AnnouncementConfig, BannerEventType } from '../types/catalog';

export interface BannerTheme {
  id: BannerEventType;
  label: string;
  announcementBar: string;
  announcementDot: string;
  announcementLink: string;
  navbarBg: string;
  navbarScrolledBg: string;
  navbarCartBtn: string;
  heroGlow: string;
  heroCard: string;
  heroPill: string;
  heroPillDot: string;
  heroAccentText: string;
  heroPrimaryBtn: string;
  heroSeasonalTag: string;
}

export const BANNER_THEMES: Record<BannerEventType, BannerTheme> = {
  standard: {
    id: 'standard',
    label: 'Standard Bottega',
    announcementBar: 'bg-botanical-950 text-stone-200 border-b border-white/10',
    announcementDot: 'bg-emerald-400',
    announcementLink: 'text-petal hover:text-white',
    navbarBg: 'bg-cream/90 backdrop-blur-md border-b border-stone-300/50 py-2 sm:py-3',
    navbarScrolledBg: 'bg-cream/95 backdrop-blur-xl shadow-md border-b border-stone-300/80 py-1.5 sm:py-2',
    navbarCartBtn: 'bg-botanical-950 text-white hover:bg-clay',
    heroGlow: 'from-botanical-100/20 via-transparent to-transparent',
    heroCard: 'bg-cream/80 border-white/90',
    heroPill: 'bg-botanical-950 text-petal',
    heroPillDot: 'bg-pink-400',
    heroAccentText: 'text-clay',
    heroPrimaryBtn: 'bg-botanical-950 hover:bg-clay text-white',
    heroSeasonalTag: '',
  },
  natale: {
    id: 'natale',
    label: 'Natale & Feste',
    announcementBar: 'bg-gradient-to-r from-[#0B291E] via-[#133A2A] to-[#7A1C1C] text-amber-50 border-b border-amber-300/35',
    announcementDot: 'bg-amber-300',
    announcementLink: 'text-amber-200 hover:text-white',
    navbarBg: 'bg-[#FAF6EE]/92 backdrop-blur-md border-b border-amber-300/60 py-2 sm:py-3',
    navbarScrolledBg: 'bg-[#FAF6EE]/95 backdrop-blur-xl shadow-md border-b border-amber-400/60 py-1.5 sm:py-2',
    navbarCartBtn: 'bg-[#133A2A] text-amber-50 hover:bg-[#8B2323]',
    heroGlow: 'from-emerald-900/15 via-amber-200/15 to-rose-900/10',
    heroCard: 'bg-[#FBF8F1]/88 border-amber-200/90',
    heroPill: 'bg-[#133A2A] text-amber-200 border border-amber-300/40',
    heroPillDot: 'bg-amber-300',
    heroAccentText: 'text-[#8B2323]',
    heroPrimaryBtn: 'bg-[#133A2A] hover:bg-[#8B2323] text-white',
    heroSeasonalTag: '🎄 Atmosfera Natale & Feste • Edizione Invernale VELORA',
  },
  san_valentino: {
    id: 'san_valentino',
    label: 'San Valentino',
    announcementBar: 'bg-gradient-to-r from-[#4A0E1C] via-[#7A162E] to-[#9F1239] text-rose-50 border-b border-rose-300/30',
    announcementDot: 'bg-rose-300',
    announcementLink: 'text-rose-200 hover:text-white',
    navbarBg: 'bg-[#FDF5F6]/92 backdrop-blur-md border-b border-rose-200/70 py-2 sm:py-3',
    navbarScrolledBg: 'bg-[#FDF5F6]/95 backdrop-blur-xl shadow-md border-b border-rose-300/70 py-1.5 sm:py-2',
    navbarCartBtn: 'bg-[#7A162E] text-white hover:bg-[#9F1239]',
    heroGlow: 'from-rose-400/20 via-pink-200/15 to-transparent',
    heroCard: 'bg-[#FFF8F8]/88 border-rose-200/90',
    heroPill: 'bg-[#7A162E] text-rose-100 border border-rose-300/30',
    heroPillDot: 'bg-rose-300',
    heroAccentText: 'text-[#9F1239]',
    heroPrimaryBtn: 'bg-[#7A162E] hover:bg-[#9F1239] text-white',
    heroSeasonalTag: '❤️ Speciale San Valentino • Rose & Bouquet d’Amore',
  },
  festa_della_mamma: {
    id: 'festa_della_mamma',
    label: 'Festa della Mamma',
    announcementBar: 'bg-gradient-to-r from-[#4A1D3D] via-[#7E2B5B] to-[#B44B79] text-pink-50 border-b border-pink-200/30',
    announcementDot: 'bg-pink-300',
    announcementLink: 'text-pink-100 hover:text-white',
    navbarBg: 'bg-[#FDF6FA]/92 backdrop-blur-md border-b border-pink-200/70 py-2 sm:py-3',
    navbarScrolledBg: 'bg-[#FDF6FA]/95 backdrop-blur-xl shadow-md border-b border-pink-300/70 py-1.5 sm:py-2',
    navbarCartBtn: 'bg-[#7E2B5B] text-white hover:bg-[#B44B79]',
    heroGlow: 'from-pink-300/20 via-fuchsia-200/10 to-transparent',
    heroCard: 'bg-[#FFF9FC]/88 border-pink-200/90',
    heroPill: 'bg-[#7E2B5B] text-pink-100 border border-pink-200/30',
    heroPillDot: 'bg-pink-300',
    heroAccentText: 'text-[#B44B79]',
    heroPrimaryBtn: 'bg-[#7E2B5B] hover:bg-[#B44B79] text-white',
    heroSeasonalTag: '🌸 Festa della Mamma • Peonie & Creazioni Floreali',
  },
  primavera: {
    id: 'primavera',
    label: 'Offerta Lampo / Primavera',
    announcementBar: 'bg-gradient-to-r from-[#1E4430] via-[#92400E] to-[#C86D5B] text-amber-50 border-b border-amber-200/35',
    announcementDot: 'bg-amber-300',
    announcementLink: 'text-amber-100 hover:text-white',
    navbarBg: 'bg-[#FDF9F0]/92 backdrop-blur-md border-b border-amber-200/70 py-2 sm:py-3',
    navbarScrolledBg: 'bg-[#FDF9F0]/95 backdrop-blur-xl shadow-md border-b border-amber-300/70 py-1.5 sm:py-2',
    navbarCartBtn: 'bg-[#92400E] text-white hover:bg-clay',
    heroGlow: 'from-amber-300/20 via-emerald-200/15 to-transparent',
    heroCard: 'bg-[#FFFBF4]/88 border-amber-200/90',
    heroPill: 'bg-[#1E4430] text-amber-200 border border-amber-300/30',
    heroPillDot: 'bg-amber-300',
    heroAccentText: 'text-[#B45309]',
    heroPrimaryBtn: 'bg-[#92400E] hover:bg-clay text-white',
    heroSeasonalTag: '⚡ Promo Speciale Attiva • Selezione Stagionale',
  },
};

export function getBannerTheme(
  event?: AnnouncementConfig['specialEvent'],
  isActive = true
): BannerTheme {
  if (!isActive || !event || !(event in BANNER_THEMES)) {
    return BANNER_THEMES.standard;
  }
  return BANNER_THEMES[event];
}
