'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, MapPin, Tag, ArrowRight, Clock } from 'lucide-react';
import { EventItem } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { useLanguage } from '@/context/LanguageContext';

export function EventCard({
  event,
  onSelect,
}: {
  event: EventItem;
  onSelect?: (event: EventItem) => void;
}) {
  const { language, t } = useLanguage();

  return (
    <div className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative w-full h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute top-3.5 left-3.5 z-10">
          <Badge variant="primary" className="backdrop-blur-md bg-white/90 dark:bg-slate-900/90 shadow-2xs">
            {event.category}
          </Badge>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/90">
          <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg">
            <Calendar size={13} className="text-amber-300" />
            <span>{event.date}</span>
          </div>
          <span className="bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg text-[11px]">
            {event.entryFee.split('(')[0]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-1">
            {language === 'hi' && event.hindiTitle ? event.hindiTitle : event.title}
          </h3>

          <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <MapPin size={13} className="text-teal-600 dark:text-teal-400 shrink-0" />
            <span className="line-clamp-1">{event.location}</span>
          </div>

          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[140px]">
            By {event.organizer}
          </span>

          <button
            type="button"
            onClick={() => onSelect && onSelect(event)}
            className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition"
          >
            <span>{t.events.viewEvent}</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
