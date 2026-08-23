'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  Filter,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Sparkles,
  MapPin,
  Star,
  Clock,
  RotateCcw,
} from 'lucide-react';
import { placesData } from '@/data/places';
import { PlaceCard } from '@/components/places/PlaceCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { CategoryType } from '@/types';

function ExploreContent() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get('search') || '';
  const initialCategory = (searchParams.get('category') as CategoryType) || 'all';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [openNowOnly, setOpenNowOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'popularity' | 'rating' | 'name'>('popularity');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', label: language === 'hi' ? 'सभी स्थान' : 'All Places' },
    { id: 'heritage', label: language === 'hi' ? 'धरोहर' : 'Heritage' },
    { id: 'lakes', label: language === 'hi' ? 'झीलें' : 'Lakes' },
    { id: 'nature', label: language === 'hi' ? 'प्रकृति' : 'Nature' },
    { id: 'culture', label: language === 'hi' ? 'संस्कृति' : 'Culture' },
    { id: 'hidden_gem', label: language === 'hi' ? 'हिडन जेम्स' : 'Hidden Gems' },
  ];

  const filteredPlaces = useMemo(() => {
    return placesData
      .filter((place) => {
        // Search term matching
        if (searchTerm.trim()) {
          const term = searchTerm.toLowerCase();
          const matchesName = place.name.toLowerCase().includes(term);
          const matchesDesc = place.description.toLowerCase().includes(term);
          const matchesTags = place.tags.some((tag) => tag.toLowerCase().includes(term));
          const matchesLoc = place.location.toLowerCase().includes(term);
          if (!matchesName && !matchesDesc && !matchesTags && !matchesLoc) return false;
        }

        // Category filter
        if (selectedCategory !== 'all' && place.category !== selectedCategory) {
          return false;
        }

        // Rating filter
        if (selectedRating > 0 && place.rating < selectedRating) {
          return false;
        }

        // Open now filter
        if (openNowOnly && !place.isOpenNow) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return b.reviewCount - a.reviewCount; // Popularity
      });
  }, [searchTerm, selectedCategory, selectedRating, openNowOnly, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedRating(0);
    setOpenNowOnly(false);
    setSortBy('popularity');
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
          <Sparkles size={14} />
          <span>{language === 'hi' ? 'भोपाल दर्शनीय स्थल' : 'Explore Bhopal Destinations'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {language === 'hi' ? 'भोपाल के आकर्षण खोजें' : 'Discover All Attractions'}
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {language === 'hi'
            ? 'यूनेस्को धरोहरों से लेकर शांत झीलों और हरे-भरे जंगलों तक, भोपाल की हर खूबसूरती का अनुभव करें।'
            : 'Filter by category, rating, opening hours, and location to curate your personalized Bhopal expedition.'}
        </p>
      </div>

      {/* Control Bar: Search & Filter Inputs */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-md mb-10 space-y-5">
        {/* Search & Mode Switcher Row */}
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative w-full flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, tags, UNESCO, lake, wildlife..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-teal-500"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort destinations"
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none"
              >
                <option value="popularity">Most Popular</option>
                <option value="rating">Top Rated (4.9 - 4.5)</option>
                <option value="name">Alphabetical (A - Z)</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
                aria-label="Grid View"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
                aria-label="List View"
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Category & Additional Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Additional Filter Switches */}
          <div className="flex items-center gap-2.5">
            {/* Rating Filter */}
            <button
              type="button"
              onClick={() => setSelectedRating(selectedRating === 4.8 ? 0 : 4.8)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
                selectedRating === 4.8
                  ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              <Star size={13} className={selectedRating === 4.8 ? 'fill-amber-400 text-amber-500' : ''} />
              <span>4.8+ Stars</span>
            </button>

            {/* Open Now Toggle */}
            <button
              type="button"
              onClick={() => setOpenNowOnly(!openNowOnly)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
                openNowOnly
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              <Clock size={13} />
              <span>Open Now</span>
            </button>

            {/* Reset Button */}
            {(searchTerm || selectedCategory !== 'all' || selectedRating > 0 || openNowOnly) && (
              <button
                type="button"
                onClick={resetFilters}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition"
                title="Reset all filters"
                aria-label="Reset all filters"
              >
                <RotateCcw size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count Banner */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
          Showing <span className="text-slate-900 dark:text-slate-100 font-bold">{filteredPlaces.length}</span> destinations in Bhopal
        </p>
      </div>

      {/* Destinations List / Grid */}
      {filteredPlaces.length > 0 ? (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {filteredPlaces.map((place) => (
            <PlaceCard key={place.id} place={place} viewMode={viewMode} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No attractions match your criteria"
          description="Try clearing search keywords or selecting 'All Places' to view the full directory of Bhopal's landmarks."
          onAction={resetFilters}
          actionText="Reset All Filters"
        />
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading attractions...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
