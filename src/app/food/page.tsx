'use client';

import React, { useState } from 'react';
import {
  Utensils,
  Search,
  Leaf,
  Flame,
  Coffee,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { foodData } from '@/data/food';
import { FoodCard } from '@/components/food/FoodCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useLanguage } from '@/context/LanguageContext';
import { FoodCategoryType } from '@/types';

export default function FoodPage() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', label: language === 'hi' ? 'सभी व्यंजन' : 'All Delicacies' },
    { id: 'street_food', label: language === 'hi' ? 'स्ट्रीट फूड' : 'Street Food' },
    { id: 'traditional', label: language === 'hi' ? 'पारंपरिक नवाबी' : 'Traditional Nawabi' },
    { id: 'vegetarian', label: language === 'hi' ? 'शाकाहारी' : 'Vegetarian' },
    { id: 'desserts', label: language === 'hi' ? 'मिठाइयां' : 'Desserts' },
    { id: 'cafes', label: language === 'hi' ? 'कैफे व चाय' : 'Cafes & Tea' },
  ];

  const filteredFood = foodData.filter((item) => {
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchName = item.name.toLowerCase().includes(term);
      const matchDesc = item.description.toLowerCase().includes(term);
      const matchSpots = item.bestPlacesToTry.some((s) => s.toLowerCase().includes(term));
      if (!matchName && !matchDesc && !matchSpots) return false;
    }
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    if (vegOnly && !item.isVegetarian) {
      return false;
    }
    return true;
  });

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold mb-3">
          <Utensils size={14} />
          <span>Gastronomic Capital of MP</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {language === 'hi' ? 'भोपाल का शाही खान-पान' : 'Flavors & Royal Cuisine of Bhopal'}
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {language === 'hi'
            ? 'सुबह के गर्म पोहा-जलेबी से लेकर शाम के चटोरी गली के कबाब, सुलेमानी चाय और नवाबी बिरयानी तक।'
            : 'From morning street-corner Poha Jalebi to centuries-old Nawabi kormas, Sulaimani chai, and lakeside artisanal cafes.'}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-md mb-10 space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Poha Jalebi, Gosht Korma, Kebabs, Chatori Gali, Manohar..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Veg Only Toggle */}
          <button
            type="button"
            onClick={() => setVegOnly(!vegOnly)}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition border shrink-0 ${
              vegOnly
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
            }`}
          >
            <Leaf size={15} className={vegOnly ? 'text-white' : 'text-emerald-500'} />
            <span>Pure Vegetarian Only</span>
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pt-2 border-t border-slate-100 dark:border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Food Grid */}
      {filteredFood.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFood.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No food items match your criteria"
          description="Try resetting your search query or vegetarian toggle to browse the full culinary menu."
          onAction={() => {
            setSearchTerm('');
            setSelectedCategory('all');
            setVegOnly(false);
          }}
          actionText="Reset Food Filters"
        />
      )}
    </div>
  );
}
