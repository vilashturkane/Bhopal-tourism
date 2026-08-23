'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Compass,
  Heart,
  Zap,
  Landmark,
  Trees,
  Utensils,
  ArrowRight,
} from 'lucide-react';
import { recommendationCategories } from '@/data/recommendations';
import { placesData } from '@/data/places';
import { PlaceCard } from '@/components/places/PlaceCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { AudienceType } from '@/types';

export function SmartRecommendations() {
  const { t, language } = useLanguage();
  const [activeAudience, setActiveAudience] = useState<AudienceType>('family');

  const currentCategory =
    recommendationCategories.find((c) => c.id === activeAudience) ||
    recommendationCategories[0];

  const matchedPlaces = placesData.filter((place) =>
    currentCategory.recommendedPlacesSlugs.includes(place.slug)
  );

  const getIcon = (id: AudienceType) => {
    switch (id) {
      case 'family':
        return <Users size={16} />;
      case 'solo':
        return <Compass size={16} />;
      case 'couple':
        return <Heart size={16} />;
      case 'adventure':
        return <Zap size={16} />;
      case 'history':
        return <Landmark size={16} />;
      case 'nature':
        return <Trees size={16} />;
      case 'food':
        return <Utensils size={16} />;
      default:
        return <Compass size={16} />;
    }
  };

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.recommendations.heading}
        subtitle={t.recommendations.subheading}
        badge={language === 'hi' ? 'स्मार्ट सुझाव' : 'AI Travel Match'}
      />

      {/* Audience Category Pills */}
      <div className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {recommendationCategories.map((cat) => {
          const isActive = activeAudience === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveAudience(cat.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md scale-105'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-700'
              }`}
            >
              {getIcon(cat.id)}
              <span>{language === 'hi' ? cat.hindiLabel : cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Category Info Highlight Bar */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-teal-900/10 via-teal-500/10 to-amber-500/10 border border-teal-500/20 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
            {getIcon(activeAudience)}
          </div>
          <div>
            <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100">
              {language === 'hi' ? currentCategory.hindiLabel : currentCategory.label}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {currentCategory.tagline}
            </p>
          </div>
        </div>

        <Link
          href={`/planner?travelType=${activeAudience}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold transition shadow-2xs shrink-0"
        >
          <span>Plan for this vibe</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Recommended Places Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {matchedPlaces.slice(0, 3).map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </section>
  );
}
