import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { CategorySection } from '@/components/home/CategorySection';
import { FeaturedPlaces } from '@/components/home/FeaturedPlaces';
import { SmartRecommendations } from '@/components/home/SmartRecommendations';
import { AIPlannerPreview } from '@/components/home/AIPlannerPreview';
import { InteractiveMapPreview } from '@/components/home/InteractiveMapPreview';
import { FoodSection } from '@/components/home/FoodSection';
import { EventsPreview } from '@/components/home/EventsPreview';
import { SafetyBanner } from '@/components/home/SafetyBanner';
import { Testimonials } from '@/components/home/Testimonials';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Quick Categories */}
      <CategorySection />

      {/* 3. Featured Places */}
      <FeaturedPlaces />

      {/* 4. Smart Recommendations (For You) */}
      <SmartRecommendations />

      {/* 5. AI Trip Planner Preview */}
      <AIPlannerPreview />

      {/* 6. Interactive Map Preview */}
      <InteractiveMapPreview />

      {/* 7. Local Food & Flavors */}
      <FoodSection />

      {/* 8. Events & Cultural Festivals */}
      <EventsPreview />

      {/* 9. Travel Safely in Bhopal */}
      <SafetyBanner />

      {/* 10. Testimonials */}
      <Testimonials />
    </div>
  );
}
