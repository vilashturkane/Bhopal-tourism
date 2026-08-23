'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  Clock,
  Calendar,
  Ticket,
  ShieldCheck,
  CheckCircle2,
  Share2,
  Bookmark,
  Sparkles,
  ArrowLeft,
  Navigation,
  Utensils,
  Landmark,
  Heart,
  PlusCircle,
  Check,
} from 'lucide-react';
import { placesData } from '@/data/places';
import { foodData } from '@/data/food';
import { Rating } from '@/components/ui/Rating';
import { Badge } from '@/components/ui/Badge';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { PlaceCard } from '@/components/places/PlaceCard';
import { FoodCard } from '@/components/food/FoodCard';
import { useLanguage } from '@/context/LanguageContext';
import { useUserState } from '@/context/UserStateContext';

export default function PlaceDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const { language, t } = useLanguage();
  const { addRecentlyViewed, saveItinerary } = useUserState();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);
  const [addedToItinerary, setAddedToItinerary] = useState(false);

  const place = placesData.find((p) => p.slug === slug) || placesData[0];

  useEffect(() => {
    if (slug) {
      addRecentlyViewed(slug);
    }
  }, [slug, addRecentlyViewed]);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const handleAddToItinerary = () => {
    setAddedToItinerary(true);
    setTimeout(() => setAddedToItinerary(false), 2500);
  };

  // Nearby attractions from dataset
  const nearbyPlacesList = placesData.filter((p) =>
    place.nearbyAttractions.some((n) => p.name.includes(n) || p.slug.includes(n))
  );

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back Navigation Bar */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition"
        >
          <ArrowLeft size={16} />
          <span>Back to all attractions</span>
        </Link>

        {/* Action Buttons: Favorite & Share */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold transition shadow-2xs"
          >
            {copiedShare ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} />}
            <span>{copiedShare ? 'Link Copied!' : 'Share'}</span>
          </button>
          <FavoriteButton slug={place.slug} size="md" />
        </div>
      </div>

      {/* Main Grid: Gallery & Place Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left Column: Image Gallery (7 Cols) */}
        <div className="lg:col-span-7 space-y-3">
          {/* Main Large Image */}
          <div className="relative w-full h-80 sm:h-[420px] rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-lg border border-slate-200/80 dark:border-slate-800/80">
            <Image
              src={place.images[activeImageIndex] || place.featuredImage}
              alt={place.name}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge variant="primary" className="backdrop-blur-md bg-white/90 dark:bg-slate-900/90">
                {place.categoryLabel}
              </Badge>
              {place.isOpenNow && (
                <Badge variant="success" className="backdrop-blur-md bg-emerald-500/90 text-white">
                  Open Now
                </Badge>
              )}
            </div>
          </div>

          {/* Thumbnail Strip */}
          {place.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
              {place.images.map((imgUrl, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  className={`relative w-24 h-16 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === index
                      ? 'border-teal-500 scale-105 shadow-md'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image src={imgUrl} alt={`Thumbnail ${index + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Title, Quick Facts & CTA (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Rating value={place.rating} count={place.reviewCount} size="md" />
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {language === 'hi' && place.hindiName ? place.hindiName : place.name}
            </h1>

            <div className="mt-2.5 flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <MapPin size={15} className="text-teal-600 dark:text-teal-400 shrink-0" />
              <span>{place.location}</span>
            </div>

            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {place.description}
            </p>

            {/* Quick Metrics Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <Clock size={14} className="text-teal-500" />
                  <span>Duration</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">
                  {place.estimatedDuration}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <Ticket size={14} className="text-amber-500" />
                  <span>Entry Fee</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">
                  {place.entryFee.split('|')[0]}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <Calendar size={14} className="text-sky-500" />
                  <span>Best Time</span>
                </div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">
                  {place.bestTimeToVisit.split('(')[0]}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <Clock size={14} className="text-emerald-500" />
                  <span>Timings</span>
                </div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1 truncate">
                  {place.timings.split('(')[0]}
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleAddToItinerary}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition shadow-md active:scale-95"
            >
              {addedToItinerary ? <Check size={18} /> : <PlusCircle size={18} />}
              <span>{addedToItinerary ? 'Added to Itinerary!' : 'Add to My Itinerary'}</span>
            </button>

            <Link
              href={`/planner?placeSlug=${place.slug}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm hover:opacity-90 transition shadow-xs"
            >
              <Sparkles size={16} className="text-amber-400 dark:text-amber-500" />
              <span>Plan Trip with AI</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Highlights & Things To Do */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Things To Do Checklist (7 Cols) */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Sparkles size={18} className="text-teal-500" />
            <span>Things to Do & Experiences</span>
          </h2>
          <div className="space-y-3">
            {place.thingsToDo.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* Facilities Badges */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Available Facilities
            </h3>
            <div className="flex flex-wrap gap-2">
              {place.facilities.map((fac) => (
                <span
                  key={fac}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5"
                >
                  <ShieldCheck size={13} className="text-teal-500" />
                  <span>{fac}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Location & Interactive Coordinates Card (5 Cols) */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Navigation size={18} className="text-teal-500" />
              <span>Location & Getting There</span>
            </h2>

            {/* Stylized Mini Map Card */}
            <div className="relative w-full h-44 rounded-2xl bg-slate-950 overflow-hidden border border-slate-800 flex items-center justify-center mb-4">
              <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-teal-500 text-slate-950 flex items-center justify-center shadow-lg animate-bounce">
                  <MapPin size={20} className="fill-slate-950" />
                </div>
                <span className="text-xs font-bold text-white mt-2 px-2.5 py-0.5 rounded-md bg-black/60 backdrop-blur-md">
                  {place.coordinates.lat}° N, {place.coordinates.lng}° E
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400">
              <strong className="text-slate-900 dark:text-slate-200">Address:</strong> {place.location}
            </p>
          </div>

          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${place.coordinates.lat},${place.coordinates.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs transition"
          >
            <Navigation size={14} className="text-teal-500" />
            <span>Open Directions in Maps</span>
          </a>
        </div>
      </div>

      {/* Nearby Food & Dining Section */}
      <div className="mb-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Nearby Food & Cafes
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Top culinary stops located close to {place.name}
            </p>
          </div>
          <Link
            href="/food"
            className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline"
          >
            Explore all food →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {foodData.slice(0, 4).map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>

      {/* Nearby Attractions */}
      {nearbyPlacesList.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Other Nearby Attractions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyPlacesList.map((p) => (
              <PlaceCard key={p.id} place={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
