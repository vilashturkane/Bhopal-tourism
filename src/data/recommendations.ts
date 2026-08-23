import { AudienceType } from '@/types';

export interface RecommendationCategory {
  id: AudienceType;
  label: string;
  hindiLabel: string;
  tagline: string;
  iconName: string;
  recommendedPlacesSlugs: string[];
  bannerImage: string;
}

export const recommendationCategories: RecommendationCategory[] = [
  {
    id: 'family',
    label: 'Family Vacation',
    hindiLabel: 'पारिवारिक यात्रा',
    tagline: 'Safe, fun-filled, and enriching destinations suitable for all generations.',
    iconName: 'Users',
    recommendedPlacesSlugs: ['upper-lake', 'van-vihar', 'tribal-museum', 'sanchi-stupa', 'manuabhan-tekri'],
    bannerImage: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'solo',
    label: 'Solo Explorer',
    hindiLabel: 'एकल यात्री (सोलो)',
    tagline: 'Peaceful trails, immersive heritage walks, and vibrant cafe workspaces.',
    iconName: 'Compass',
    recommendedPlacesSlugs: ['van-vihar', 'sanchi-stupa', 'tribal-museum', 'bhimbetka-caves', 'taj-ul-masajid'],
    bannerImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'couple',
    label: 'Romantic Getaway',
    hindiLabel: 'युगल यात्रा',
    tagline: 'Serene sunset lake cruises, hilltop vistas, and romantic dining spots.',
    iconName: 'Heart',
    recommendedPlacesSlugs: ['upper-lake', 'manuabhan-tekri', 'gauhar-mahal', 'kerwa-dam'],
    bannerImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'adventure',
    label: 'Adventure & Thrills',
    hindiLabel: 'रोमांच व प्रकृति',
    tagline: 'Zip-lining, forest cycling, rock explorations, and water sports.',
    iconName: 'Zap',
    recommendedPlacesSlugs: ['kerwa-dam', 'van-vihar', 'bhimbetka-caves', 'upper-lake'],
    bannerImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'history',
    label: 'History & Heritage',
    hindiLabel: 'इतिहास एवं धरोहर',
    tagline: 'Ancient UNESCO rock art, Ashokan stupas, and grand Nawabi architecture.',
    iconName: 'Landmark',
    recommendedPlacesSlugs: ['sanchi-stupa', 'bhimbetka-caves', 'taj-ul-masajid', 'bhojpur-temple', 'shaukat-mahal', 'state-museum'],
    bannerImage: 'https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'nature',
    label: 'Nature & Wildlife',
    hindiLabel: 'प्रकृति व वन्यजीव',
    tagline: 'Lush lakeside national parks, migratory birding, and reservoir tranquil views.',
    iconName: 'Trees',
    recommendedPlacesSlugs: ['van-vihar', 'upper-lake', 'kerwa-dam', 'bhimbetka-caves'],
    bannerImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'food',
    label: 'Food & Culinary',
    hindiLabel: 'खान-पान व स्वाद',
    tagline: 'Nawabi kormas, morning Poha Jalebi, street kebabs, and tea addas.',
    iconName: 'Utensils',
    recommendedPlacesSlugs: ['gauhar-mahal', 'shaukat-mahal', 'upper-lake'],
    bannerImage: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
  }
];
