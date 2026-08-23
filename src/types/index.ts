export type CategoryType = 
  | 'heritage'
  | 'lakes'
  | 'nature'
  | 'food'
  | 'shopping'
  | 'culture'
  | 'family'
  | 'hidden_gem';

export type AudienceType = 
  | 'solo'
  | 'family'
  | 'couple'
  | 'adventure'
  | 'history'
  | 'nature'
  | 'food'
  | 'culture'
  | 'shopping';

export interface Place {
  id: string;
  slug: string;
  name: string;
  hindiName?: string;
  shortDescription: string;
  description: string;
  category: CategoryType;
  categoryLabel: string;
  rating: number;
  reviewCount: number;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  images: string[];
  featuredImage: string;
  estimatedDuration: string;
  bestTimeToVisit: string;
  timings: string;
  entryFee: string;
  facilities: string[];
  thingsToDo: string[];
  nearbyAttractions: string[];
  nearbyFood: string[];
  isFeatured?: boolean;
  isOpenNow?: boolean;
  tags: string[];
  audience: AudienceType[];
}

export type FoodCategoryType = 
  | 'street_food'
  | 'traditional'
  | 'vegetarian'
  | 'desserts'
  | 'cafes';

export interface FoodItem {
  id: string;
  name: string;
  hindiName?: string;
  shortDescription?: string;
  description: string;
  category: FoodCategoryType;
  categoryLabel: string;
  isVegetarian: boolean;
  image: string;
  priceRange: string;
  popularity: number;
  bestPlacesToTry: string[];
  famousFor: string;
  tags: string[];
}

export interface EventItem {
  id: string;
  title: string;
  hindiTitle?: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  image: string;
  entryFee: string;
  organizer: string;
  tags: string[];
}

export interface ActivityItem {
  time: string;
  placeName: string;
  placeSlug?: string;
  activity: string;
  travelTime?: string;
  estimatedCost?: string;
  foodSuggestion?: string;
  location?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  theme: string;
  activities: ActivityItem[];
}

export interface Itinerary {
  id: string;
  title: string;
  description: string;
  daysCount: number;
  budgetLevel: 'budget' | 'moderate' | 'luxury';
  travelType: 'solo' | 'family' | 'couple' | 'friends';
  interests: string[];
  pace: 'relaxed' | 'balanced' | 'fast';
  days: ItineraryDay[];
  estimatedTotalCost: string;
  featuredImage: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  type: 'emergency' | 'hospital' | 'police' | 'tourist_assistance' | 'helpline';
  number: string;
  address?: string;
  available: string;
  description: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  avatar: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  visitedPlace: string;
}

export interface UserPreferences {
  savedPlaces: string[];
  savedItineraries: Itinerary[];
  recentlyViewed: string[];
  interests: string[];
}
