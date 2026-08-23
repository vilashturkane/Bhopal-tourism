'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  PhoneCall,
  Hospital,
  Compass,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { emergencyContacts, safetyTips } from '@/data/safety';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';

export function SafetyBanner() {
  const { t, language } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-semibold mb-3">
              <ShieldCheck size={15} />
              <span>{language === 'hi' ? 'यात्री सुरक्षा' : 'Traveler Safety & Assistance'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t.safety.heading}
            </h2>
            <p className="mt-3 text-slate-300 text-base max-w-2xl">
              {t.safety.subheading}
            </p>
          </div>

          <Link
            href="/safety"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-teal-500/20 self-start md:self-auto shrink-0"
          >
            <span>{language === 'hi' ? 'सभी सहायता नंबर देखें' : 'View All Helplines & Tips'}</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Quick Access Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: National 112 */}
          <div className="p-6 rounded-3xl bg-slate-800/90 border border-slate-700/80 flex flex-col justify-between hover:border-rose-500/50 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-4">
                <PhoneCall size={22} />
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-rose-400 px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/20">
                24/7 Universal
              </span>
              <h3 className="text-xl font-black text-white mt-2">
                Dial 112
              </h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                National Emergency response for Police, Fire, and Ambulance dispatch.
              </p>
            </div>
            <a
              href="tel:112"
              className="mt-5 w-full text-center py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition shadow-sm"
            >
              {t.safety.callNow} (112)
            </a>
          </div>

          {/* Card 2: MP Tourism Helpline */}
          <div className="p-6 rounded-3xl bg-slate-800/90 border border-slate-700/80 flex flex-col justify-between hover:border-teal-500/50 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-4">
                <Compass size={22} />
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-teal-400 px-2 py-0.5 rounded-md bg-teal-500/10 border border-teal-500/20">
                Tourist Help
              </span>
              <h3 className="text-lg font-bold text-white mt-2">
                1800-233-7777
              </h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Official MP Tourism toll-free guidance, guide verification & hotel support.
              </p>
            </div>
            <a
              href="tel:18002337777"
              className="mt-5 w-full text-center py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition shadow-sm"
            >
              {t.safety.callNow} (Toll-Free)
            </a>
          </div>

          {/* Card 3: Hospitals & Trauma */}
          <div className="p-6 rounded-3xl bg-slate-800/90 border border-slate-700/80 flex flex-col justify-between hover:border-amber-500/50 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
                <Hospital size={22} />
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-amber-400 px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20">
                Medical & Trauma
              </span>
              <h3 className="text-lg font-bold text-white mt-2">
                AIIMS & Hamidia
              </h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Apex government super-specialty trauma centers and emergency ambulance 108.
              </p>
            </div>
            <Link
              href="/safety"
              className="mt-5 w-full text-center py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold text-xs transition"
            >
              View Hospital Directory
            </Link>
          </div>

          {/* Card 4: Safety Tips Summary */}
          <div className="p-6 rounded-3xl bg-slate-800/90 border border-slate-700/80 flex flex-col justify-between hover:border-sky-500/50 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-4">
                <CheckCircle2 size={22} />
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-sky-400 px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/20">
                Smart Tips
              </span>
              <h3 className="text-lg font-bold text-white mt-2">
                Safe & Verified
              </h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Prepaid auto booths at stations, lake life-jackets, and authorized ASI guides.
              </p>
            </div>
            <Link
              href="/safety"
              className="mt-5 w-full text-center py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold text-xs transition"
            >
              Read Travel Guidelines
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
