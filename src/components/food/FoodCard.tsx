'use client';

import React from 'react';
import Image from 'next/image';
import { Utensils, MapPin, Sparkles, Flame, Check } from 'lucide-react';
import { FoodItem } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { useLanguage } from '@/context/LanguageContext';

export function FoodCard({ food }: { food: FoodItem }) {
  const { language } = useLanguage();

  return (
    <div className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative w-full h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Image
          src={food.image}
          alt={food.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Veg / Non-Veg Indicator */}
        <div className="absolute top-3.5 left-3.5 z-10">
          <Badge variant={food.isVegetarian ? 'veg' : 'non-veg'}>
            <span
              className={`w-2 h-2 rounded-full mr-1.5 ${
                food.isVegetarian ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
            />
            <span>{food.isVegetarian ? 'Pure Veg' : 'Non-Veg'}</span>
          </Badge>
        </div>

        {/* Popularity Badge */}
        <div className="absolute top-3.5 right-3.5 z-10">
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/10">
            <Flame size={13} className="text-amber-400 fill-amber-400" />
            <span>{food.popularity}% Love</span>
          </div>
        </div>

        {/* Category Label */}
        <div className="absolute bottom-3 left-3 z-10 text-xs text-white/90 font-medium">
          {food.categoryLabel}
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
            {language === 'hi' && food.hindiName ? food.hindiName : food.name}
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {food.description}
          </p>

          {/* Best Spots */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
              <MapPin size={12} className="text-teal-600 dark:text-teal-400 shrink-0" />
              <span>Famous Spots</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-1">
              {food.bestPlacesToTry[0]}
            </p>
          </div>
        </div>

        {/* Price and Footer */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
          <span className="font-bold text-teal-700 dark:text-teal-400">
            {food.priceRange}
          </span>
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            {food.tags[0]}
          </span>
        </div>
      </div>
    </div>
  );
}
