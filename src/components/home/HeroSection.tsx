'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Compass,
  Sparkles,
  MapPin,
  Waves,
  Landmark,
  Star,
  Users,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SearchBar } from '@/components/ui/SearchBar';

export function HeroSection() {
  const { t, language } = useLanguage();

  const stats = [
    {
      icon: <Waves size={18} className="text-teal-400" />,
      label: t.hero.statsLakes,
      sub: 'Upper Lake, Kerwa, Shahpura',
    },
    {
      icon: <Landmark size={18} className="text-amber-400" />,
      label: t.hero.statsHeritage,
      sub: 'Sanchi Stupa & Bhimbetka',
    },
    {
      icon: <Star size={18} className="text-amber-300 fill-amber-300" />,
      label: t.hero.statsRating,
      sub: 'Over 50,000+ Reviews',
    },
    {
      icon: <Users size={18} className="text-sky-400" />,
      label: t.hero.statsVisitors,
      sub: 'Global & Indian Travelers',
    },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-8 pb-16 overflow-hidden">
      {/* Background Image with Deep Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85"
          alt="Upper Lake Bhopal Sunset"
          fill
          priority
          className="object-cover object-center scale-105 animate-subtle-zoom"
        />
        {/* Layered overlays for premium contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/75 to-slate-950/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-950/50 via-transparent to-amber-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Top Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-medium mb-6 shadow-md animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-teal-300 font-semibold">{t.hero.tagline}</span>
          <span className="text-white/40">|</span>
          <span className="text-slate-200">Madhya Pradesh, India</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-5xl">
          {t.hero.title.split('Bhopal').map((part, i, arr) => (
            <React.Fragment key={i}>
              {part}
              {i < arr.length - 1 && (
                <span className="bg-gradient-to-r from-teal-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
                  Bhopal
                </span>
              )}
            </React.Fragment>
          ))}
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-200/90 max-w-3xl font-normal leading-relaxed">
          {t.hero.subtitle}
        </p>

        {/* Prominent Search Bar */}
        <div className="w-full max-w-2xl mt-8">
          <SearchBar placeholder={t.hero.searchPlaceholder} size="lg" />
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-base transition shadow-lg shadow-teal-500/25 active:scale-95"
          >
            <Compass size={19} />
            <span>{t.hero.ctaExplore}</span>
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/planner"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-semibold text-base backdrop-blur-md border border-white/20 transition active:scale-95"
          >
            <Sparkles size={18} className="text-amber-300" />
            <span>{t.hero.ctaPlan}</span>
          </Link>
        </div>

        {/* Floating Travel Statistics Cards */}
        <div className="mt-14 w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-white/10 text-left hover:border-teal-500/40 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="p-2 rounded-xl bg-white/10">{stat.icon}</div>
                <div className="font-bold text-sm sm:text-base text-white">
                  {stat.label}
                </div>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 pl-1">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
