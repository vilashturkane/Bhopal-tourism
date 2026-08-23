'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { eventsData } from '@/data/events';
import { EventCard } from '@/components/events/EventCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';

export function EventsPreview() {
  const { t, language } = useLanguage();

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeading
          title={t.events.heading}
          subtitle={t.events.subheading}
          badge={language === 'hi' ? 'उत्सव व कार्यक्रम' : 'Cultural Calendar'}
          align="left"
          className="mb-0"
        />

        <Link
          href="/events"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-teal-700 dark:text-teal-300 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-2xs self-start md:self-auto shrink-0"
        >
          <span>{t.events.viewAll}</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventsData.slice(0, 3).map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
