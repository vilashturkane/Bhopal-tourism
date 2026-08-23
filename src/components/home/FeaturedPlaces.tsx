'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { placesData } from '@/data/places';
import { PlaceCard } from '@/components/places/PlaceCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { CategoryType } from '@/types';

export function FeaturedPlaces() {
  const { t, language } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState<'all' | CategoryType>('all');

  const filterTabs = [
    { id: 'all', label: language === 'hi' ? 'सभी मुख्य आकर्षण' : 'All Top Sights' },
    { id: 'heritage', label: language === 'hi' ? 'धरोहर' : 'Heritage' },
    { id: 'lakes', label: language === 'hi' ? 'झीलें' : 'Lakes' },
    { id: 'nature', label: language === 'hi' ? 'प्रकृति व सफारी' : 'Nature & Safari' },
    { id: 'culture', label: language === 'hi' ? 'संस्कृति व संग्रहालय' : 'Culture & Art' },
  ];

  // Specific 8 primary attractions for the homepage
  const featuredSlugs = [
    'upper-lake',
    'van-vihar',
    'sanchi-stupa',
    'taj-ul-masajid',
    'bhimbetka-caves',
    'state-museum',
    'gauhar-mahal',
    'bhojpur-temple',
  ];

  const primaryPlaces = placesData.filter((p) => featuredSlugs.includes(p.slug));

  const filteredPlaces =
    selectedFilter === 'all'
      ? primaryPlaces
      : primaryPlaces.filter((p) => p.category === selectedFilter);

  return (
    <section className="py-20 bg-slate-50/70 dark:bg-slate-950/40 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            title={t.featured.heading}
            subtitle={t.featured.subheading}
            badge={language === 'hi' ? 'अवश्य देखें' : 'Featured Sights'}
            align="left"
            className="mb-0"
          />

          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-teal-700 dark:text-teal-300 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-2xs self-start md:self-auto shrink-0"
          >
            <span>{t.featured.viewAll}</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id as any)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                selectedFilter === tab.id
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-teal-500/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPlaces.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </div>
    </section>
  );
}
