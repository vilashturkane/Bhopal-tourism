'use client';

import React from 'react';
import { Heart } from 'lucide-react';
import { useUserState } from '@/context/UserStateContext';
import { cn } from '@/lib/utils';

interface FavoriteButtonProps {
  slug: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function FavoriteButton({ slug, className, size = 'md' }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useUserState();
  const active = isFavorite(slug);

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  const buttonSizes = {
    sm: 'p-1.5',
    md: 'p-2.5',
    lg: 'p-3',
  };

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(slug);
      }}
      aria-label={active ? 'Remove from favorites' : 'Save to favorites'}
      className={cn(
        'rounded-full transition-all duration-200 backdrop-blur-md',
        'bg-white/80 dark:bg-slate-900/80 hover:scale-110 active:scale-95 shadow-sm',
        'border border-white/40 dark:border-slate-700/60',
        buttonSizes[size],
        active
          ? 'text-rose-500 hover:text-rose-600'
          : 'text-slate-600 dark:text-slate-300 hover:text-rose-500 dark:hover:text-rose-400',
        className
      )}
    >
      <Heart
        size={iconSizes[size]}
        className={cn('transition-transform duration-200', active && 'fill-rose-500 scale-105')}
      />
    </button>
  );
}
