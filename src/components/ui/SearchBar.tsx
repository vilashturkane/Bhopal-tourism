'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  onSearch?: (query: string) => void;
  size?: 'sm' | 'md' | 'lg';
}

export function SearchBar({
  placeholder = 'Search Upper Lake, Sanchi Stupa, Poha Jalebi...',
  className,
  onSearch,
  size = 'lg',
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (onSearch) {
      onSearch(query);
    } else {
      router.push(`/explore?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const isLarge = size === 'lg';

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'relative flex items-center w-full transition-all duration-200',
        'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg shadow-slate-900/5 dark:shadow-black/20 focus-within:border-teal-500 dark:focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-500/20',
        isLarge ? 'p-2 sm:p-2.5' : 'p-1.5',
        className
      )}
    >
      <div className="flex items-center pl-3 text-slate-400 dark:text-slate-500">
        <Search size={isLarge ? 22 : 18} />
      </div>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search destinations, food, and attractions"
        className={cn(
          'w-full bg-transparent px-3 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none',
          isLarge ? 'text-base sm:text-lg' : 'text-sm'
        )}
      />

      <button
        type="submit"
        className={cn(
          'inline-flex items-center justify-center gap-2 font-medium text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-600 rounded-xl transition-all duration-150 shadow-sm shrink-0',
          isLarge ? 'px-5 py-3 text-sm sm:text-base' : 'px-3 py-1.5 text-xs'
        )}
      >
        <Sparkles size={isLarge ? 18 : 14} />
        <span className="hidden sm:inline">Search</span>
      </button>
    </form>
  );
}
