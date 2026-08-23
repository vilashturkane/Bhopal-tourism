import React from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  value: number;
  count?: number;
  showCount?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Rating({ value, count, showCount = true, size = 'md' }: RatingProps) {
  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 20 : 16;
  const textSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base font-semibold' : 'text-sm font-medium';

  return (
    <div className="inline-flex items-center gap-1.5" aria-label={`Rating: ${value} out of 5 stars`}>
      <div className="flex items-center text-amber-500">
        <Star size={iconSize} className="fill-amber-400 text-amber-500" />
      </div>
      <span className={`${textSize} text-slate-800 dark:text-slate-200`}>
        {value.toFixed(1)}
      </span>
      {showCount && count !== undefined && (
        <span className="text-xs text-slate-500 dark:text-slate-400">
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
}
