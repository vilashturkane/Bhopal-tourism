'use client';

import React from 'react';
import Link from 'next/link';
import {
  Landmark,
  Waves,
  Trees,
  Utensils,
  ShoppingBag,
  Palette,
  Users,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CategoryType } from '@/types';

interface CategoryItem {
  id: CategoryType;
  name: string;
  count: string;
  icon: React.ReactNode;
  gradient: string;
  description: string;
}

export function CategorySection() {
  const { t, language } = useLanguage();

  const categories: CategoryItem[] = [
    {
      id: 'heritage',
      name: t.categories.heritage,
      count: '12+ Sites',
      icon: <Landmark size={26} />,
      gradient: 'from-amber-500/20 to-orange-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30',
      description: 'Ancient UNESCO stupas, rock shelters, and grand Nawabi palaces.',
    },
    {
      id: 'lakes',
      name: t.categories.lakes,
      count: '17+ Lakes',
      icon: <Waves size={26} />,
      gradient: 'from-teal-500/20 to-cyan-500/20 text-teal-600 dark:text-teal-400 border-teal-500/30',
      description: 'Bhojtal waterfronts, boat clubs, sunset promenades, and calm dams.',
    },
    {
      id: 'nature',
      name: t.categories.nature,
      count: '8+ Sanctuaries',
      icon: <Trees size={26} />,
      gradient: 'from-emerald-500/20 to-green-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
      description: 'Van Vihar national park safari, migratory birding, and teak forests.',
    },
    {
      id: 'food',
      name: t.categories.food,
      count: '40+ Delicacies',
      icon: <Utensils size={26} />,
      gradient: 'from-rose-500/20 to-pink-500/20 text-rose-600 dark:text-rose-400 border-rose-500/30',
      description: 'Morning Poha Jalebi, Nawabi Korma, Chatori Gali, and Sulaimani chai.',
    },
    {
      id: 'shopping',
      name: t.categories.shopping,
      count: '15+ Bazaars',
      icon: <ShoppingBag size={26} />,
      gradient: 'from-indigo-500/20 to-purple-500/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
      description: 'Chanderi & Maheshwari silks, MP tribal arts, and silver jewelry.',
    },
    {
      id: 'culture',
      name: t.categories.culture,
      count: '10+ Museums',
      icon: <Palette size={26} />,
      gradient: 'from-violet-500/20 to-fuchsia-500/20 text-violet-600 dark:text-violet-400 border-violet-500/30',
      description: 'World-renowned MP Tribal Museum, Bharat Bhavan, and State Museum.',
    },
    {
      id: 'family',
      name: t.categories.family,
      count: '20+ Friendly Sights',
      icon: <Users size={26} />,
      gradient: 'from-sky-500/20 to-blue-500/20 text-sky-600 dark:text-sky-400 border-sky-500/30',
      description: 'Open cycling tracks, water sports, parks, and cable-car ropeways.',
    },
    {
      id: 'hidden_gem',
      name: t.categories.hidden_gem,
      count: '9+ Secret Spots',
      icon: <Sparkles size={26} />,
      gradient: 'from-yellow-500/20 to-amber-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-500/30',
      description: 'French Gothic Shaukat Mahal, Kerwa zip-line, and hill sanctuaries.',
    },
  ];

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.categories.heading}
        subtitle={t.categories.subheading}
        badge={language === 'hi' ? 'श्रेणियां' : 'Categories'}
      />

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/explore?category=${cat.id}`}
            className="group relative p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-teal-500/50 dark:hover:border-teal-500/50 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br border flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${cat.gradient}`}
              >
                {cat.icon}
              </div>
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                {cat.name}
              </h3>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {cat.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-teal-600 dark:text-teal-400">
              <span>{cat.count}</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
