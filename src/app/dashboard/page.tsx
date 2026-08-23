'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Bookmark,
  Calendar,
  Compass,
  Heart,
  Clock,
  Sparkles,
  Trash2,
  ArrowRight,
  User,
  Settings,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { placesData } from '@/data/places';
import { PlaceCard } from '@/components/places/PlaceCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useUserState } from '@/context/UserStateContext';
import { useLanguage } from '@/context/LanguageContext';

export default function DashboardPage() {
  const { language } = useLanguage();
  const {
    favorites,
    savedItineraries,
    removeItinerary,
    recentlyViewed,
    auth,
  } = useUserState();

  const [activeTab, setActiveTab] = useState<'saved' | 'itineraries' | 'recent' | 'stats'>('saved');

  const favoritedPlaces = placesData.filter((p) => favorites.includes(p.slug));
  const recentPlaces = placesData.filter((p) => recentlyViewed.includes(p.slug));

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Profile & Dashboard Top Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-teal-900 via-slate-900 to-amber-950 text-white shadow-xl mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 text-center md:text-left">
          <div className="w-16 h-16 rounded-2xl bg-teal-500 text-slate-950 flex items-center justify-center font-black text-2xl shadow-lg shrink-0">
            {auth.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {auth.name}’s Travel Dashboard
              </h1>
              <span className="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[10px] uppercase font-bold">
                Explorer
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Manage your saved Bhopal bucket list, AI itineraries, and personalized travel stats.
            </p>
          </div>
        </div>

        <Link
          href="/planner"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition shadow-md active:scale-95 shrink-0"
        >
          <Sparkles size={16} />
          <span>New AI Itinerary</span>
        </Link>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'saved', label: `Saved Places (${favorites.length})`, icon: <Bookmark size={15} /> },
          {
            id: 'itineraries',
            label: `Saved Itineraries (${savedItineraries.length})`,
            icon: <Calendar size={15} />,
          },
          { id: 'recent', label: `Recently Viewed (${recentlyViewed.length})`, icon: <Clock size={15} /> },
          { id: 'stats', label: 'Trip Progress & Stats', icon: <Compass size={15} /> },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: Saved Places */}
      {activeTab === 'saved' && (
        <div>
          {favoritedPlaces.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoritedPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No saved places yet"
              description="Click the heart icon on any attraction card in Bhopal to build your personal bucket list."
              actionText="Explore Bhopal Attractions"
              actionHref="/explore"
            />
          )}
        </div>
      )}

      {/* Tab 2: Saved Itineraries */}
      {activeTab === 'itineraries' && (
        <div className="space-y-6">
          {savedItineraries.length > 0 ? (
            savedItineraries.map((itin) => (
              <div
                key={itin.id}
                className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                      {itin.daysCount}-Day Plan
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Est: {itin.estimatedTotalCost}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {itin.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {itin.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/planner?days=${itin.daysCount}&budget=${itin.budgetLevel}&travelType=${itin.travelType}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition shadow-xs"
                  >
                    <span>View Itinerary</span>
                    <ArrowRight size={14} />
                  </Link>

                  <button
                    type="button"
                    onClick={() => removeItinerary(itin.id)}
                    className="p-2.5 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 bg-slate-100 dark:bg-slate-800 transition"
                    title="Remove Itinerary"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <EmptyState
              title="No saved itineraries"
              description="Use our AI Trip Planner to craft a multi-day itinerary and save it here."
              actionText="Generate AI Itinerary"
              actionHref="/planner"
            />
          )}
        </div>
      )}

      {/* Tab 3: Recently Viewed */}
      {activeTab === 'recent' && (
        <div>
          {recentPlaces.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No recently viewed places"
              description="Browse destinations across Bhopal to see your recent browsing history here."
              actionText="Explore Places"
              actionHref="/explore"
            />
          )}
        </div>
      )}

      {/* Tab 4: Travel Stats */}
      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
            <div className="text-3xl font-black text-teal-600 dark:text-teal-400">
              {favorites.length}
            </div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1">
              Bucket List Sights
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Saved for upcoming trip</p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
            <div className="text-3xl font-black text-amber-500">
              2
            </div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1">
              UNESCO Wonders
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Sanchi & Bhimbetka</p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
            <div className="text-3xl font-black text-sky-500">
              {savedItineraries.length}
            </div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1">
              AI Schedules
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Custom route plans</p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
            <div className="text-3xl font-black text-emerald-500">
              100%
            </div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1">
              Bhopal Ready
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Safety & helplines verified</p>
          </div>
        </div>
      )}
    </div>
  );
}
