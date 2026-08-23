'use client';

import React from 'react';
import Image from 'next/image';
import { Quote } from 'lucide-react';
import { testimonialsData } from '@/data/testimonials';
import { Rating } from '@/components/ui/Rating';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';

export function Testimonials() {
  const { t, language } = useLanguage();

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.testimonials.heading}
        subtitle={t.testimonials.subheading}
        badge={language === 'hi' ? 'यात्री समीक्षाएं' : 'Real Experiences'}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonialsData.map((test) => (
          <div
            key={test.id}
            className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <Rating value={test.rating} showCount={false} />
                <Quote size={24} className="text-teal-500/30" />
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                “{test.comment}”
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border-2 border-teal-500/40">
                <Image
                  src={test.avatar}
                  alt={test.author}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {test.author}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {test.location} • Visited {test.visitedPlace}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
