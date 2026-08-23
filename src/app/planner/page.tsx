'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  Clock,
  Utensils,
  Share2,
  Bookmark,
  Download,
  Check,
  Bot,
  RotateCcw,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateSmartItinerary } from '@/lib/gemini-client';
import { curatedItineraries } from '@/data/itineraries';
import { Itinerary } from '@/types';
import { useLanguage } from '@/context/LanguageContext';
import { useUserState } from '@/context/UserStateContext';

function PlannerContent() {
  const { t } = useLanguage();
  const { saveItinerary } = useUserState();
  const searchParams = useSearchParams();

  // Wizard state
  const [days, setDays] = useState(Number(searchParams.get('days')) || 2);
  const [budget, setBudget] = useState<'budget' | 'moderate' | 'luxury'>(
    (searchParams.get('budget') as any) || 'moderate'
  );
  const [travelType, setTravelType] = useState<'solo' | 'family' | 'couple' | 'friends'>(
    (searchParams.get('travelType') as any) || 'family'
  );
  const [interests, setInterests] = useState<string[]>(
    searchParams.get('interests')?.split(',').filter(Boolean) || ['Heritage', 'Lakes', 'Food']
  );
  const [pace, setPace] = useState<'relaxed' | 'balanced' | 'fast'>('balanced');

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<Itinerary | null>(
    curatedItineraries[0]
  );
  const [activeDayTab, setActiveDayTab] = useState(1);
  const [isSaved, setIsSaved] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const interestOptions = [
    'History',
    'Nature',
    'Food',
    'Culture',
    'Shopping',
    'Adventure',
    'Lakes',
    'Photography',
  ];

  const toggleInterest = (val: string) => {
    setInterests((prev) =>
      prev.includes(val) ? prev.filter((i) => i !== val) : [...prev, val]
    );
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateSmartItinerary({
        days,
        budget,
        travelType,
        interests,
        pace,
      });
      setGeneratedItinerary(result);
      setActiveDayTab(1);
      setIsSaved(false);

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0d9488', '#f59e0b', '#0284c7', '#10b981'],
        });
      } catch {
        // Ignore in test env
      }
    } catch {
      // Fallback
    } finally {
      setIsGenerating(false);
    }
  };

  // Auto-generate if query param specifies
  useEffect(() => {
    if (searchParams.get('autoGenerate') === 'true') {
      handleGenerate();
    }
  }, []);

  const handleSave = () => {
    if (generatedItinerary) {
      saveItinerary(generatedItinerary);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
          <Sparkles size={14} className="text-amber-500" />
          <span>{t.aiPlanner.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t.aiPlanner.heading}
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {t.aiPlanner.subheading}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Wizard Form Panel (5 Cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-6 sm:p-7 shadow-md h-fit space-y-7">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <Bot size={20} className="text-teal-500" />
              <span>Trip Configuration</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setDays(2);
                setBudget('moderate');
                setTravelType('family');
                setInterests(['Heritage', 'Lakes', 'Food']);
                setPace('balanced');
              }}
              className="text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          </div>

          {/* 1. Duration */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 block">
              1. Duration (Days)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDays(d)}
                  className={`py-2.5 rounded-xl text-xs font-bold transition ${
                    days === d
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {d} {d === 1 ? 'Day' : 'Days'}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Budget */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 block">
              2. Budget Tier
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'budget', label: 'Budget', est: '₹800/d' },
                { id: 'moderate', label: 'Moderate', est: '₹2,200/d' },
                { id: 'luxury', label: 'Luxury', est: '₹5,000+/d' },
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBudget(b.id as any)}
                  className={`p-2.5 rounded-xl text-center transition ${
                    budget === b.id
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold">{b.label}</div>
                  <div className="text-[10px] opacity-80">{b.est}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Companions */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 block">
              3. Travel Companions
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'solo', label: 'Solo' },
                { id: 'couple', label: 'Couple' },
                { id: 'family', label: 'Family' },
                { id: 'friends', label: 'Friends' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setTravelType(c.id as any)}
                  className={`py-2.5 rounded-xl text-xs font-bold transition ${
                    travelType === c.id
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Preferred Pace */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 block">
              4. Travel Pace
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'relaxed', label: 'Relaxed', sub: '3 sights/day' },
                { id: 'balanced', label: 'Balanced', sub: '4 sights/day' },
                { id: 'fast', label: 'Packed', sub: '5+ sights/day' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPace(p.id as any)}
                  className={`p-2.5 rounded-xl text-center transition ${
                    pace === p.id
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold">{p.label}</div>
                  <div className="text-[10px] opacity-80">{p.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 5. Interests */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 block">
              5. Select Interests
            </label>
            <div className="flex flex-wrap gap-1.5">
              {interestOptions.map((opt) => {
                const isSelected = interests.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleInterest(opt)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                      isSelected
                        ? 'bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-300 dark:border-teal-800'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-transparent'
                    }`}
                  >
                    {isSelected && <Check size={12} />}
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold text-sm sm:text-base shadow-lg shadow-teal-600/25 transition active:scale-95 cursor-pointer"
          >
            <Sparkles size={18} />
            <span>{isGenerating ? 'AI Generating Itinerary...' : t.aiPlanner.generateBtn}</span>
          </button>
        </div>

        {/* Itinerary Display Panel (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {generatedItinerary ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden shadow-lg">
              {/* Itinerary Hero Header */}
              <div className="relative p-6 sm:p-8 bg-gradient-to-br from-teal-900 via-slate-900 to-amber-950 text-white">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="text-xs uppercase font-bold px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40">
                    {generatedItinerary.daysCount}-Day Itinerary
                  </span>
                  <div className="text-xs text-amber-300 font-bold bg-black/40 px-3 py-1 rounded-full">
                    Est. Budget: {generatedItinerary.estimatedTotalCost}
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {generatedItinerary.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {generatedItinerary.description}
                </p>

                {/* Itinerary Header Actions */}
                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSave}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition"
                    >
                      {isSaved ? <Check size={14} /> : <Bookmark size={14} />}
                      <span>{isSaved ? 'Saved to Dashboard!' : t.aiPlanner.saveBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleShare}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition"
                    >
                      {copiedShare ? <Check size={14} className="text-emerald-400" /> : <Share2 size={14} />}
                      <span>{copiedShare ? 'Copied' : t.aiPlanner.shareBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePrint}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition"
                    >
                      <Download size={14} />
                      <span>{t.aiPlanner.downloadBtn}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Day Tabs */}
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 flex items-center gap-2 overflow-x-auto no-scrollbar">
                {generatedItinerary.days.map((day) => (
                  <button
                    key={day.day}
                    onClick={() => setActiveDayTab(day.day)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
                      activeDayTab === day.day
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Day {day.day}: {day.title.split(':')[0]}
                  </button>
                ))}
              </div>

              {/* Timeline of Selected Day */}
              <div className="p-6 sm:p-8 space-y-6">
                {generatedItinerary.days
                  .find((d) => d.day === activeDayTab)
                  ?.activities.map((activity, idx) => (
                    <div key={idx} className="relative pl-8 sm:pl-10 before:absolute before:left-3 before:top-3 before:bottom-0 before:w-0.5 before:bg-teal-500/30 last:before:hidden">
                      {/* Timeline Indicator Dot */}
                      <div className="absolute left-1.5 top-1.5 w-3.5 h-3.5 rounded-full bg-teal-500 border-2 border-white dark:border-slate-900 shadow-xs" />

                      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-bold text-teal-700 dark:text-teal-400">
                            <Clock size={13} />
                            <span>{activity.time}</span>
                          </div>

                          {activity.estimatedCost && (
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">
                              {activity.estimatedCost}
                            </span>
                          )}
                        </div>

                        <h4 className="text-base font-bold text-slate-900 dark:text-white">
                          {activity.placeSlug ? (
                            <Link
                              href={`/explore/${activity.placeSlug}`}
                              className="hover:text-teal-600 dark:hover:text-teal-400 underline decoration-teal-500/40"
                            >
                              {activity.placeName}
                            </Link>
                          ) : (
                            activity.placeName
                          )}
                        </h4>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {activity.activity}
                        </p>

                        {/* Local Food Pairing Note */}
                        {activity.foodSuggestion && (
                          <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center gap-1.5 text-xs text-amber-700 dark:text-amber-400 font-medium">
                            <Utensils size={13} />
                            <span>Recommended Bite: {activity.foodSuggestion}</span>
                          </div>
                        )}

                        {activity.travelTime && (
                          <div className="text-[11px] text-slate-400">
                            🚗 Transit: {activity.travelTime}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 border border-dashed rounded-3xl">
              Configure parameters on the left and click Generate.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PlannerPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading AI Trip Planner...</div>}>
      <PlannerContent />
    </Suspense>
  );
}
