'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { Place } from '@/types';
import { Rating } from '@/components/ui/Rating';
import { Badge } from '@/components/ui/Badge';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';

interface PlaceCardProps {
  place: Place;
  className?: string;
  viewMode?: 'grid' | 'list';
}

export function PlaceCard({ place, className, viewMode = 'grid' }: PlaceCardProps) {
  const { language, t } = useLanguage();
  const isList = viewMode === 'list';

  return (
    <div
      className={cn(
        'group relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex',
        isList ? 'flex-col sm:flex-row' : 'flex-col',
        className
      )}
    >
      {/* Image Section */}
      <div
        className={cn(
          'relative overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800',
          isList ? 'w-full sm:w-72 h-56 sm:h-auto' : 'w-full h-56 sm:h-60'
        )}
      >
        <Image
          src={place.featuredImage}
          alt={place.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Category & Status Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5 z-10">
          <Badge variant="primary" className="backdrop-blur-md bg-white/90 dark:bg-slate-900/90 shadow-2xs">
            {place.categoryLabel}
          </Badge>
          {place.isOpenNow && (
            <Badge variant="success" className="backdrop-blur-md bg-emerald-500/90 text-white border-transparent">
              {t.featured.openNow}
            </Badge>
          )}
        </div>

        {/* Favorite Button */}
        <div className="absolute top-3.5 right-3.5 z-10">
          <FavoriteButton slug={place.slug} size="sm" />
        </div>

        {/* Time duration on image */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-white/90 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg">
          <Clock size={13} className="text-teal-300" />
          <span>{place.estimatedDuration}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Location & Rating Header */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 truncate">
              <MapPin size={13} className="text-teal-600 dark:text-teal-400 shrink-0" />
              <span className="truncate">{place.location.split(',')[0]}</span>
            </div>
            <Rating value={place.rating} count={place.reviewCount} size="sm" />
          </div>

          {/* Place Title */}
          <Link href={`/explore/${place.slug}`} className="group-hover:text-teal-600 dark:group-hover:text-teal-400 transition">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight line-clamp-1">
              {language === 'hi' && place.hindiName ? place.hindiName : place.name}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {place.shortDescription}
          </p>

          {/* Key tags */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {place.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">
            {place.entryFee.split('|')[0]}
          </div>

          <Link
            href={`/explore/${place.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/60 dark:hover:bg-teal-900/60 text-teal-700 dark:text-teal-300 font-semibold text-xs transition active:scale-95 shrink-0"
          >
            <span>{t.featured.viewDetails}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
