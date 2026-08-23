'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Compass,
  Utensils,
  Hotel,
  Hospital,
  ShieldAlert,
  ArrowRight,
  Navigation,
  Layers,
} from 'lucide-react';
import { placesData } from '@/data/places';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Rating } from '@/components/ui/Rating';

export function InteractiveMapPreview() {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<
    'attractions' | 'restaurants' | 'hotels' | 'hospitals' | 'emergency'
  >('attractions');
  const [selectedPlace, setSelectedPlace] = useState(placesData[0]);

  const mapMarkers = [
    {
      id: 'upper-lake',
      title: 'Upper Lake (Bhojtal)',
      category: 'attractions',
      lat: '23.2505° N',
      lng: '77.3752° E',
      top: '42%',
      left: '38%',
      slug: 'upper-lake',
    },
    {
      id: 'van-vihar',
      title: 'Van Vihar Safari',
      category: 'attractions',
      lat: '23.2307° N',
      lng: '77.3695° E',
      top: '56%',
      left: '32%',
      slug: 'van-vihar',
    },
    {
      id: 'taj-ul-masajid',
      title: 'Taj-ul-Masajid',
      category: 'attractions',
      lat: '23.2625° N',
      lng: '77.3927° E',
      top: '30%',
      left: '52%',
      slug: 'taj-ul-masajid',
    },
    {
      id: 'sanchi',
      title: 'Sanchi Stupa (UNESCO)',
      category: 'attractions',
      lat: '23.4873° N',
      lng: '77.7418° E',
      top: '15%',
      left: '75%',
      slug: 'sanchi-stupa',
    },
    {
      id: 'bhimbetka',
      title: 'Bhimbetka Cave Art (UNESCO)',
      category: 'attractions',
      lat: '22.9372° N',
      lng: '77.6127° E',
      top: '80%',
      left: '65%',
      slug: 'bhimbetka-caves',
    },
    {
      id: 'manohar',
      title: 'Manohar Dairy & Sweets',
      category: 'restaurants',
      lat: '23.2312° N',
      lng: '77.4321° E',
      top: '50%',
      left: '58%',
    },
    {
      id: 'chatori',
      title: 'Chatori Gali Street Food',
      category: 'restaurants',
      lat: '23.2590° N',
      lng: '77.4010° E',
      top: '35%',
      left: '56%',
    },
    {
      id: 'jehan-numa',
      title: 'Jehan Numa Palace Heritage Hotel',
      category: 'hotels',
      lat: '23.2450° N',
      lng: '77.3850° E',
      top: '48%',
      left: '46%',
    },
    {
      id: 'aiims',
      title: 'AIIMS Bhopal Trauma Center',
      category: 'hospitals',
      lat: '23.2050° N',
      lng: '77.4600° E',
      top: '68%',
      left: '70%',
    },
    {
      id: 'emergency-112',
      title: 'Central Police Assistance Control',
      category: 'emergency',
      lat: '23.2500° N',
      lng: '77.4100° E',
      top: '40%',
      left: '50%',
    },
  ];

  const visibleMarkers = mapMarkers.filter(
    (m) => activeCategory === 'attractions' || m.category === activeCategory
  );

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.mapPreview.heading}
        subtitle={t.mapPreview.subheading}
        badge={language === 'hi' ? 'मानचित्र' : 'Live Map'}
      />

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {/* Map Header Controls */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70 dark:bg-slate-950/40">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'attractions', label: t.mapPreview.attractions, icon: <Compass size={14} /> },
              { id: 'restaurants', label: t.mapPreview.restaurants, icon: <Utensils size={14} /> },
              { id: 'hotels', label: t.mapPreview.hotels, icon: <Hotel size={14} /> },
              { id: 'hospitals', label: t.mapPreview.hospitals, icon: <Hospital size={14} /> },
              { id: 'emergency', label: t.mapPreview.emergency, icon: <ShieldAlert size={14} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id as any)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  activeCategory === tab.id
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-teal-500'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <Link
            href="/map"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-semibold hover:opacity-90 transition shadow-xs"
          >
            <Navigation size={14} />
            <span>{t.mapPreview.exploreFullMap}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Map Canvas / Visualization UI */}
        <div className="relative w-full h-[450px] bg-slate-900 overflow-hidden select-none">
          {/* Stylized Vector Map Grid & Water Body Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-80" />

          {/* Stylized Upper Lake & Lower Lake SVG Representation */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            {/* Upper Lake (Bhojtal) shape */}
            <path
              d="M 120,240 Q 220,180 340,200 T 480,260 Q 420,330 280,310 T 140,280 Z"
              fill="#0ea5e9"
              className="animate-pulse-subtle"
            />
            {/* Lower Lake shape */}
            <path d="M 440,270 Q 480,240 520,260 T 500,300 Z" fill="#38bdf8" />
            {/* Kerwa Dam reservoir shape */}
            <path d="M 280,360 Q 320,340 360,370 T 320,410 Z" fill="#0284c7" />
          </svg>

          {/* Map Compass Rose */}
          <div className="absolute top-4 right-4 z-10 flex flex-col items-center bg-slate-900/80 backdrop-blur-md border border-slate-700/80 p-2.5 rounded-2xl text-[11px] font-bold text-slate-300">
            <span className="text-teal-400">N</span>
            <div className="w-px h-4 bg-slate-600 my-0.5" />
            <Layers size={14} className="text-slate-400" />
          </div>

          {/* Interactive Place Markers */}
          {visibleMarkers.map((marker) => (
            <button
              key={marker.id}
              onClick={() => {
                const found = placesData.find((p) => p.slug === marker.slug);
                if (found) setSelectedPlace(found);
              }}
              style={{ top: marker.top, left: marker.left }}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-7 h-7 rounded-full bg-teal-400/40 animate-ping" />
                <div className="relative w-8 h-8 rounded-full bg-teal-500 text-slate-950 border-2 border-white shadow-lg flex items-center justify-center group-hover:scale-125 transition-transform">
                  <MapPin size={16} className="fill-slate-950" />
                </div>
                {/* Marker Tooltip */}
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none">
                  {marker.title}
                </div>
              </div>
            </button>
          ))}

          {/* Floating Selected Place Info Card Preview */}
          <div className="absolute bottom-4 left-4 right-4 sm:left-4 sm:right-auto sm:w-96 z-20 bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-4 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  {selectedPlace.categoryLabel}
                </span>
                <h4 className="font-bold text-base text-white mt-1.5 line-clamp-1">
                  {selectedPlace.name}
                </h4>
                <p className="text-xs text-slate-300 mt-1 line-clamp-1">
                  {selectedPlace.location}
                </p>
              </div>
              <Rating value={selectedPlace.rating} showCount={false} size="sm" />
            </div>

            <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">{selectedPlace.timings}</span>
              <Link
                href={`/explore/${selectedPlace.slug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-400 hover:text-teal-300"
              >
                <span>Details & Route</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
