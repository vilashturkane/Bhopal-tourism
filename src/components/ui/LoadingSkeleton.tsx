import React from 'react';
import { cn } from '@/lib/utils';

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800',
        className
      )}
    />
  );
}

export function PlaceCardSkeleton() {
  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm p-4 flex flex-col gap-4">
      <LoadingSkeleton className="h-52 w-full rounded-2xl" />
      <div className="space-y-2">
        <LoadingSkeleton className="h-6 w-3/4" />
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-5/6" />
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
        <LoadingSkeleton className="h-5 w-20" />
        <LoadingSkeleton className="h-8 w-24 rounded-xl" />
      </div>
    </div>
  );
}
