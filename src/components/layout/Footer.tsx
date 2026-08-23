'use client';

import React from 'react';
import Link from 'next/link';
import {
  Compass,
  Heart,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="mt-auto bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-teal-900/60 via-slate-900 to-amber-950/40 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 shrink-0">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  {language === 'hi' ? 'स्मार्ट एआई ट्रिप प्लानर आज़माएं' : 'Ready to Plan Your Bhopal Trip?'}
                </h3>
                <p className="text-sm text-slate-400">
                  {language === 'hi'
                    ? 'अपनी प्राथमिकताओं के आधार पर सेकंडों में मुफ़्त यात्रा कार्यक्रम तैयार करें।'
                    : 'Get customized itineraries, budget estimates, and local food recommendations in seconds.'}
                </p>
              </div>
            </div>
            <Link
              href="/planner"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-teal-500/20 active:scale-95 shrink-0"
            >
              <Sparkles size={16} />
              <span>{t.hero.ctaPlan}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 to-amber-500 flex items-center justify-center text-slate-950 font-bold">
                <Compass size={22} />
              </div>
              <span className="font-black text-xl text-white tracking-tight">
                Bhopal Tourism
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.footer.aboutDesc}
            </p>
            <div className="flex items-center gap-2 text-xs text-teal-400 bg-teal-950/40 border border-teal-800/60 px-3 py-2 rounded-xl w-fit">
              <ShieldCheck size={16} />
              <span>MP Tourism Companion Hackathon Edition</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/explore" className="hover:text-teal-400 transition">
                  {t.nav.explore}
                </Link>
              </li>
              <li>
                <Link href="/map" className="hover:text-teal-400 transition">
                  {t.nav.map}
                </Link>
              </li>
              <li>
                <Link href="/planner" className="hover:text-teal-400 transition">
                  {t.nav.planner}
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-teal-400 transition">
                  {t.nav.assistant}
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-teal-400 transition">
                  {t.nav.dashboard}
                </Link>
              </li>
            </ul>
          </div>

          {/* Culture & Food */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              {language === 'hi' ? 'संस्कृति व स्वाद' : 'Culture & Flavors'}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/food" className="hover:text-teal-400 transition">
                  {t.nav.food}
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-teal-400 transition">
                  {t.nav.events}
                </Link>
              </li>
              <li>
                <Link href="/explore/sanchi-stupa" className="hover:text-teal-400 transition">
                  Sanchi Stupa (UNESCO)
                </Link>
              </li>
              <li>
                <Link href="/explore/bhimbetka-caves" className="hover:text-teal-400 transition">
                  Bhimbetka Rock Art
                </Link>
              </li>
              <li>
                <Link href="/explore/upper-lake" className="hover:text-teal-400 transition">
                  Upper Lake (Bhojtal)
                </Link>
              </li>
            </ul>
          </div>

          {/* Safety & Helplines */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              {t.nav.safety}
            </h4>
            <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-rose-400 font-bold">
                <PhoneCall size={14} />
                <span>National Emergency: 112</span>
              </div>
              <p className="text-slate-400">
                24/7 Police, Ambulance, Fire Helpline
              </p>
              <div className="pt-2 border-t border-slate-700 text-teal-400 font-semibold">
                MP Tourism: 1800-233-7777
              </div>
            </div>
            <Link
              href="/safety"
              className="inline-flex items-center gap-1.5 text-xs text-teal-400 hover:underline pt-1"
            >
              <span>{language === 'hi' ? 'सुरक्षा दिशानिर्देश देखें' : 'View Safety Protocols'}</span>
              <ExternalLink size={12} />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Bhopal Tourism Platform. {t.footer.rights}</p>
          <div className="flex items-center gap-6">
            <Link href="/safety" className="hover:text-slate-300 transition">
              {t.footer.privacy}
            </Link>
            <Link href="/safety" className="hover:text-slate-300 transition">
              {t.footer.terms}
            </Link>
            <span className="flex items-center gap-1 text-slate-400">
              Built with <Heart size={12} className="text-rose-500 fill-rose-500" /> for Bhopal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
