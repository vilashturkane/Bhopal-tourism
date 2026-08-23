'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  Calendar,
  Wallet,
  Users,
  Heart,
  Compass,
  ArrowRight,
  Bot,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function AIPlannerPreview() {
  const router = useRouter();
  const { t, language } = useLanguage();

  const [days, setDays] = useState(2);
  const [budget, setBudget] = useState<'budget' | 'moderate' | 'luxury'>('moderate');
  const [travelType, setTravelType] = useState<'solo' | 'family' | 'couple' | 'friends'>('family');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Heritage', 'Lakes', 'Food']);

  const interestsList = [
    'Heritage',
    'Lakes',
    'Food',
    'Nature & Wildlife',
    'Culture & Tribal Art',
    'Adventure',
    'Shopping',
  ];

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleGenerate = () => {
    const params = new URLSearchParams({
      days: days.toString(),
      budget,
      travelType,
      interests: selectedInterests.join(','),
      pace: 'balanced',
      autoGenerate: 'true',
    });
    router.push(`/planner?${params.toString()}`);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden">
      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs sm:text-sm font-semibold mb-4 backdrop-blur-md">
            <Sparkles size={16} className="text-amber-400" />
            <span>{t.aiPlanner.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            {t.aiPlanner.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            {t.aiPlanner.subheading}
          </p>
        </div>

        {/* Wizard Interactive Form Card */}
        <div className="max-w-4xl mx-auto bg-slate-800/80 backdrop-blur-xl border border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-black/40">
          <div className="space-y-8">
            {/* Step 1: Days */}
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">
                <Calendar size={16} className="text-teal-400" />
                <span>1. {t.aiPlanner.stepDays}</span>
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                {[1, 2, 3, 4, 5].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDays(d)}
                    className={`py-3 rounded-2xl text-sm font-bold transition-all ${
                      days === d
                        ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/30 scale-105'
                        : 'bg-slate-900/80 border border-slate-700 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    {d} {d === 1 ? 'Day' : 'Days'}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Budget & Travel Style */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Budget */}
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">
                  <Wallet size={16} className="text-amber-400" />
                  <span>2. {t.aiPlanner.stepBudget}</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'budget', label: 'Budget', sub: '₹800/day' },
                    { id: 'moderate', label: 'Moderate', sub: '₹2,000/day' },
                    { id: 'luxury', label: 'Luxury', sub: '₹5,000+/day' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBudget(b.id as any)}
                      className={`p-3 rounded-2xl text-left transition-all ${
                        budget === b.id
                          ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-bold'
                          : 'bg-slate-900/80 border border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <div className="text-xs font-bold">{b.label}</div>
                      <div className="text-[10px] opacity-80">{b.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Companions */}
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">
                  <Users size={16} className="text-sky-400" />
                  <span>3. {t.aiPlanner.stepTravelType}</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'solo', label: 'Solo' },
                    { id: 'couple', label: 'Couple' },
                    { id: 'family', label: 'Family' },
                    { id: 'friends', label: 'Friends' },
                  ].map((tStyle) => (
                    <button
                      key={tStyle.id}
                      type="button"
                      onClick={() => setTravelType(tStyle.id as any)}
                      className={`py-3 px-2 rounded-2xl text-xs font-bold text-center transition-all ${
                        travelType === tStyle.id
                          ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20'
                          : 'bg-slate-900/80 border border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {tStyle.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Interests */}
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">
                <Heart size={16} className="text-rose-400" />
                <span>4. {t.aiPlanner.stepInterests}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {interestsList.map((interest) => {
                  const isSelected = selectedInterests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        isSelected
                          ? 'bg-teal-500/30 border border-teal-400 text-teal-200'
                          : 'bg-slate-900/80 border border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {isSelected && <CheckCircle2 size={13} className="text-teal-400" />}
                      <span>{interest}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Bot size={16} className="text-teal-400" />
                <span>Smart route optimization & food pairings included</span>
              </div>

              <button
                type="button"
                onClick={handleGenerate}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-400 via-teal-500 to-amber-400 text-slate-950 font-extrabold text-base transition-all shadow-xl shadow-teal-500/25 hover:opacity-95 active:scale-95 cursor-pointer"
              >
                <Sparkles size={18} />
                <span>{t.aiPlanner.generateBtn}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
