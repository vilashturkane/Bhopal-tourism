'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Calendar,
  Search,
  MapPin,
  Tag,
  Clock,
  Sparkles,
  Ticket,
  X,
  CheckCircle2,
} from 'lucide-react';
import { eventsData } from '@/data/events';
import { EventCard } from '@/components/events/EventCard';
import { EventItem } from '@/types';
import { EmptyState } from '@/components/ui/EmptyState';
import { Badge } from '@/components/ui/Badge';
import { useLanguage } from '@/context/LanguageContext';

export default function EventsPage() {
  const { language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeModalEvent, setActiveModalEvent] = useState<EventItem | null>(null);
  const [registered, setRegistered] = useState(false);

  const categories = [
    { id: 'all', label: 'All Events' },
    { id: 'Cultural', label: 'Cultural & Folk' },
    { id: 'Literature & Arts', label: 'Literature & Art' },
    { id: 'Spiritual & Music', label: 'Spiritual & Classical' },
    { id: 'Nature & Wildlife', label: 'Nature & Wildlife' },
    { id: 'Shopping & Craft', label: 'Craft & Handloom' },
    { id: 'Sports & Adventure', label: 'Water Sports & Races' },
  ];

  const filteredEvents = eventsData.filter((evt) => {
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchTitle = evt.title.toLowerCase().includes(term);
      const matchDesc = evt.description.toLowerCase().includes(term);
      const matchLoc = evt.location.toLowerCase().includes(term);
      if (!matchTitle && !matchDesc && !matchLoc) return false;
    }
    if (selectedCategory !== 'all' && evt.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
          <Calendar size={14} />
          <span>Cultural & Festival Calendar</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {language === 'hi' ? 'भोपाल उत्सव व कार्यक्रम' : 'Upcoming Festivals & Events'}
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {language === 'hi'
            ? 'लोकरंग महोत्सव, भारत भवन साहित्य सम्मेलन, भोजपुर शास्त्रीय संगीत और भोपाल जल क्रीड़ा उत्सव।'
            : 'Experience vibrant tribal performances, open-air classical music at monolithic temples, and lake regattas.'}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-md mb-10 space-y-4">
        <div className="relative w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Lokrang, Literature Festival, Bhojpur Utsav, Water Carnival..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-teal-500"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pt-2 border-t border-slate-100 dark:border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((evt) => (
            <EventCard
              key={evt.id}
              event={evt}
              onSelect={(selected) => {
                setActiveModalEvent(selected);
                setRegistered(false);
              }}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No events found"
          description="Try selecting 'All Events' or modifying your search keyword."
          onAction={() => {
            setSearchTerm('');
            setSelectedCategory('all');
          }}
          actionText="Reset Event Filters"
        />
      )}

      {/* Event Details Modal */}
      {activeModalEvent && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
            <div className="relative h-56 w-full bg-slate-800 shrink-0">
              <Image
                src={activeModalEvent.image}
                alt={activeModalEvent.title}
                fill
                className="object-cover"
              />
              <button
                onClick={() => setActiveModalEvent(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-3 left-4">
                <Badge variant="primary" className="backdrop-blur-md bg-white/90 dark:bg-slate-900/90">
                  {activeModalEvent.category}
                </Badge>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {activeModalEvent.title}
              </h3>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-slate-500 flex items-center gap-1 mb-1">
                    <Calendar size={13} className="text-teal-500" />
                    <span>Dates</span>
                  </div>
                  <strong className="text-slate-800 dark:text-slate-200">{activeModalEvent.date}</strong>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-slate-500 flex items-center gap-1 mb-1">
                    <Clock size={13} className="text-amber-500" />
                    <span>Timing</span>
                  </div>
                  <strong className="text-slate-800 dark:text-slate-200">{activeModalEvent.time}</strong>
                </div>
              </div>

              <div className="text-xs text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-slate-200">Venue:</strong> {activeModalEvent.location}
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeModalEvent.description}
              </p>

              <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-xs text-teal-800 dark:text-teal-300">
                <strong>Entry Details:</strong> {activeModalEvent.entryFee} • Organized by {activeModalEvent.organizer}
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3 bg-slate-50/70 dark:bg-slate-950/40">
              <button
                type="button"
                onClick={() => setActiveModalEvent(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => setRegistered(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition shadow-sm"
              >
                {registered ? <CheckCircle2 size={14} /> : <Ticket size={14} />}
                <span>{registered ? 'Pass Reserved!' : 'Reserve Free Event Pass'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
