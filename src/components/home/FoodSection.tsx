'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, UtensilsCrossed, Leaf } from 'lucide-react';
import { foodData } from '@/data/food';
import { FoodCard } from '@/components/food/FoodCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';

export function FoodSection() {
  const { t, language } = useLanguage();
  const [vegOnly, setVegOnly] = useState(false);

  const displayedFood = vegOnly
    ? foodData.filter((item) => item.isVegetarian)
    : foodData;

  return (
    <section className="py-20 bg-slate-50/70 dark:bg-slate-950/40 border-y border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            title={t.food.heading}
            subtitle={t.food.subheading}
            badge={language === 'hi' ? 'शाही स्वाद' : 'Culinary Heritage'}
            align="left"
            className="mb-0"
          />

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {/* Vegetarian Toggle Switch */}
            <button
              type="button"
              onClick={() => setVegOnly(!vegOnly)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all border ${
                vegOnly
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-500'
              }`}
            >
              <Leaf size={14} className={vegOnly ? 'text-white' : 'text-emerald-500'} />
              <span>{t.food.vegOnly}</span>
            </button>

            <Link
              href="/food"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-teal-700 dark:text-teal-300 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-2xs"
            >
              <span>{t.food.viewAll}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedFood.slice(0, 4).map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>
    </section>
  );
}
