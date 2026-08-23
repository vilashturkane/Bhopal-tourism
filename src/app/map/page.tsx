'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  Search,
  Compass,
  Utensils,
  Hotel,
  Hospital,
  ShieldAlert,
  Layers,
  Navigation,
  ArrowRight,
  Clock,
  Star,
  Maximize2,
} from 'lucide-react';
import { placesData } from '@/data/places';
import { Rating } from '@/components/ui/Rating';
import { Badge } from '@/components/ui/Badge';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { useLanguage } from '@/context/LanguageContext';

export default function MapPage() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(placesData[0]);

  const mapPoints = [
    {
      id: 'upper-lake',
      name: 'Upper Lake (Bhojtal)',
      category: 'lakes',
      lat: 23.2505,
      lng: 77.3752,
      top: '42%',
      left: '38%',
      slug: 'upper-lake',
    },
    {
      id: 'van-vihar',
      name: 'Van Vihar National Park',
      category: 'nature',
      lat: 23.2307,
      lng: 77.3695,
      top: '55%',
      left: '34%',
      slug: 'van-vihar',
    },
    {
      id: 'taj-ul-masajid',
      name: 'Taj-ul-Masajid',
      category: 'heritage',
      lat: 23.2625,
      lng: 77.3927,
      top: '32%',
      left: '52%',
      slug: 'taj-ul-masajid',
    },
    {
      id: 'sanchi',
      name: 'Sanchi Stupa (UNESCO)',
      category: 'heritage',
      lat: 23.4873,
      lng: 77.7418,
      top: '16%',
      left: '75%',
      slug: 'sanchi-stupa',
    },
    {
      id: 'bhimbetka',
      name: 'Bhimbetka Cave Art (UNESCO)',
      category: 'heritage',
      lat: 22.9372,
      lng: 77.6127,
      top: '80%',
      left: '65%',
      slug: 'bhimbetka-caves',
    },
    {
      id: 'tribal-museum',
      name: 'MP Tribal Museum',
      category: 'culture',
      lat: 23.2422,
      lng: 77.3861,
      top: '48%',
      left: '44%',
      slug: 'tribal-museum',
    },
    {
      id: 'gauhar-mahal',
      name: 'Gauhar Mahal',
      category: 'heritage',
      lat: 23.2562,
      lng: 77.3912,
      top: '36%',
      left: '46%',
      slug: 'gauhar-mahal',
    },
    {
      id: 'bhojpur',
      name: 'Bhojpur Shiva Temple',
      category: 'culture',
      lat: 23.1006,
      lng: 77.5857,
      top: '72%',
      left: '60%',
      slug: 'bhojpur-temple',
    },
    {
      id: 'manuabhan',
      name: 'Manua Bhan Ki Tekri',
      category: 'hidden_gem',
      lat: 23.2965,
      lng: 77.3621,
      top: '24%',
      left: '30%',
      slug: 'manuabhan-tekri',
    },
    {
      id: 'kerwa',
      name: 'Kerwa Dam & Zip-line',
      category: 'nature',
      lat: 23.1612,
      lng: 77.3824,
      top: '68%',
      left: '38%',
      slug: 'kerwa-dam',
    },
  ];

  const filteredPoints = mapPoints.filter((pt) => {
    if (searchQuery.trim()) {
      if (!pt.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    }
    if (activeCategory !== 'all' && pt.category !== activeCategory) {
      return false;
    }
    return true;
  });

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Interactive Bhopal City Map
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Navigate between lakeside promenades, UNESCO monuments, and old city heritage trails.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="primary">10 Active Markers</Badge>
          <Badge variant="success">GPS Ready</Badge>
        </div>
      </div>

      {/* Main Map + Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[720px] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 shadow-xl">
        {/* Left Interactive Map Canvas (8 Cols) */}
        <div className="lg:col-span-8 relative bg-slate-950 overflow-hidden flex flex-col justify-between p-4">
          {/* Stylized Grid Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-70" />

          {/* SVG Map Features (Upper Lake & Rivers) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <path
              d="M 160,300 Q 280,220 440,240 T 620,320 Q 520,410 340,380 T 180,340 Z"
              fill="#0ea5e9"
              className="animate-pulse-subtle"
            />
            <path d="M 540,340 Q 590,300 640,330 T 620,380 Z" fill="#38bdf8" />
            <path d="M 320,460 Q 370,430 420,470 T 370,520 Z" fill="#0284c7" />
          </svg>

          {/* Map Top Floating Controls (Search & Category filter) */}
          <div className="relative z-20 space-y-3">
            {/* Search Input */}
            <div className="relative max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search marker by name..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-teal-400 shadow-lg"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {[
                { id: 'all', label: 'All Markers' },
                { id: 'heritage', label: 'Heritage & UNESCO' },
                { id: 'lakes', label: 'Lakes & Water' },
                { id: 'nature', label: 'Wildlife & Safari' },
                { id: 'culture', label: 'Culture & Museum' },
                { id: 'hidden_gem', label: 'Hidden Gems' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition backdrop-blur-md ${
                    activeCategory === cat.id
                      ? 'bg-teal-500 text-slate-950 shadow-md font-bold'
                      : 'bg-slate-900/80 text-slate-300 border border-slate-700 hover:border-slate-500'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Place Markers on Map */}
          {filteredPoints.map((pt) => {
            const isSelected = selectedPlace?.slug === pt.slug;
            return (
              <button
                key={pt.id}
                onClick={() => {
                  const found = placesData.find((p) => p.slug === pt.slug);
                  if (found) setSelectedPlace(found);
                }}
                style={{ top: pt.top, left: pt.left }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
              >
                <div className="relative flex items-center justify-center">
                  {isSelected && (
                    <span className="absolute w-9 h-9 rounded-full bg-amber-400/50 animate-ping" />
                  )}
                  <div
                    className={`relative w-8 h-8 rounded-full border-2 border-white shadow-xl flex items-center justify-center transition-transform group-hover:scale-125 ${
                      isSelected ? 'bg-amber-400 text-slate-950 scale-110' : 'bg-teal-500 text-slate-950'
                    }`}
                  >
                    <MapPin size={16} className="fill-slate-950" />
                  </div>
                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-slate-900/95 backdrop-blur-md border border-slate-700 text-white text-[11px] font-bold shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                    {pt.name}
                  </div>
                </div>
              </button>
            );
          })}

          {/* Map Compass & Bottom Legend */}
          <div className="relative z-20 flex items-end justify-between">
            <div className="p-2.5 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700 text-[11px] text-slate-300 space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                <span>Attraction</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span>Selected Sight</span>
              </div>
            </div>

            <div className="p-2.5 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700 text-[11px] font-bold text-teal-400 flex flex-col items-center">
              <span>N ↑</span>
              <span className="text-[9px] text-slate-400">Bhopal 23.25° N</span>
            </div>
          </div>
        </div>

        {/* Right Attraction Detail Sidebar (4 Cols) */}
        <div className="lg:col-span-4 p-6 flex flex-col justify-between overflow-y-auto bg-white dark:bg-slate-900">
          <div>
            <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-4 bg-slate-100 dark:bg-slate-800">
              <Image
                src={selectedPlace.featuredImage}
                alt={selectedPlace.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-3 right-3 z-10">
                <FavoriteButton slug={selectedPlace.slug} size="sm" />
              </div>
              <div className="absolute bottom-3 left-3 z-10">
                <Badge variant="primary" className="backdrop-blur-md bg-white/90 dark:bg-slate-900/90">
                  {selectedPlace.categoryLabel}
                </Badge>
              </div>
            </div>

            <div className="flex items-center justify-between mb-2">
              <Rating value={selectedPlace.rating} count={selectedPlace.reviewCount} size="sm" />
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {selectedPlace.estimatedDuration}
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {selectedPlace.name}
            </h2>

            <div className="mt-2 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <MapPin size={13} className="text-teal-600 dark:text-teal-400 shrink-0" />
              <span>{selectedPlace.location}</span>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
              {selectedPlace.description}
            </p>

            <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1.5">
              <div>
                <strong className="text-slate-700 dark:text-slate-300">Timings:</strong>{' '}
                <span className="text-slate-600 dark:text-slate-400">{selectedPlace.timings}</span>
              </div>
              <div>
                <strong className="text-slate-700 dark:text-slate-300">Entry:</strong>{' '}
                <span className="text-slate-600 dark:text-slate-400">{selectedPlace.entryFee}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPlace.coordinates.lat},${selectedPlace.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition shadow-xs"
            >
              <Navigation size={14} />
              <span>Get GPS Directions</span>
            </a>

            <Link
              href={`/explore/${selectedPlace.slug}`}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold text-xs transition"
            >
              <span>Full Details & Gallery</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
