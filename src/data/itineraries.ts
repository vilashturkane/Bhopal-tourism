import { Itinerary } from '@/types';

export const curatedItineraries: Itinerary[] = [
  {
    id: 'bhopal-2-day-heritage-lakes',
    title: 'Bhopal Highlights: Lakes, Heritage & Royal Cuisine',
    description: 'The quintessential 48-hour itinerary covering Bhopal’s iconic landmarks, tranquil lakeside sunsets, rich Nawabi feasts, and the world-renowned Tribal Museum.',
    daysCount: 2,
    budgetLevel: 'moderate',
    travelType: 'solo',
    interests: ['Heritage', 'Lakes', 'Food', 'Culture'],
    pace: 'balanced',
    estimatedTotalCost: '₹3,500 - ₹5,500',
    featuredImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    days: [
      {
        day: 1,
        title: 'Nawabi Heritage, Grand Mosques & Lake Sunset',
        theme: 'Imperial Past & Waterfront Bliss',
        activities: [
          {
            time: '08:30 AM',
            placeName: 'Manohar Dairy & Restaurant',
            activity: 'Kick off your morning with authentic hot Poha, crispy Jalebi, and spiced chai.',
            estimatedCost: '₹120',
            foodSuggestion: 'Poha Jalebi & Kadak Chai',
            travelTime: '15 mins to Taj-ul-Masajid',
          },
          {
            time: '10:00 AM',
            placeName: 'Taj-ul-Masajid & Motia Talab',
            placeSlug: 'taj-ul-masajid',
            activity: 'Marvel at Asia’s grandest pink mosque, its soaring 18-storey minarets, and tranquil marble courtyards.',
            estimatedCost: 'Free',
            travelTime: '10 mins to Shaukat Mahal',
          },
          {
            time: '12:00 PM',
            placeName: 'Shaukat Mahal, Sadar Manzil & Iqbal Maidan',
            placeSlug: 'shaukat-mahal',
            activity: 'Explore the fascinating French Gothic architecture and historical royal court.',
            estimatedCost: 'Free',
            travelTime: '10 mins to lunch',
          },
          {
            time: '01:30 PM',
            placeName: 'Hakeem Hotel / Indian Coffee House',
            activity: 'Savor traditional Bhopali Biryani or Gosht Korma, or a classic South Indian thali.',
            estimatedCost: '₹350',
            foodSuggestion: 'Bhopali Gosht Korma & Roomali Roti',
            travelTime: '20 mins to Gauhar Mahal',
          },
          {
            time: '04:00 PM',
            placeName: 'Gauhar Mahal & Handloom Emporium',
            placeSlug: 'gauhar-mahal',
            activity: 'Walk through the 1820 palace built by Qudsia Begum and browse Chanderi silk handicrafts.',
            estimatedCost: '₹50',
            travelTime: '10 mins to VIP Road',
          },
          {
            time: '05:30 PM',
            placeName: 'Upper Lake (Bhojtal) Boat Club',
            placeSlug: 'upper-lake',
            activity: 'Enjoy a sunset paddle boat or speed boat ride on Bhojtal followed by tea at VIP Road promenade.',
            estimatedCost: '₹200',
            foodSuggestion: 'Roasted Sweet Corn & Kulhad Chai',
            travelTime: '15 mins to dinner',
          },
          {
            time: '08:00 PM',
            placeName: 'Chatori Gali Food Walk',
            activity: 'Immerse in the night street food trail tasting melt-in-mouth seekh kebabs, paya soup, and Bhopali paan.',
            estimatedCost: '₹300',
            foodSuggestion: 'Charcoal Kebabs & Meetha Paan',
          }
        ]
      },
      {
        day: 2,
        title: 'Tribal Wonder, Wildlife Safari & Skyline Views',
        theme: 'Culture, Wildlife & Modern Bhopal',
        activities: [
          {
            time: '07:30 AM',
            placeName: 'Van Vihar National Park',
            placeSlug: 'van-vihar',
            activity: 'Rent a bicycle and ride along the 5km lake forest route spotting free-roaming cheetals, birds, and tigers.',
            estimatedCost: '₹80',
            travelTime: '10 mins to Tribal Museum',
          },
          {
            time: '11:00 AM',
            placeName: 'Madhya Pradesh Tribal Museum',
            placeSlug: 'tribal-museum',
            activity: 'Walk inside life-size tribal dwellings and experience the breathtaking Gond & Bhil mythology galleries.',
            estimatedCost: '₹20',
            travelTime: '15 mins to lunch',
          },
          {
            time: '01:30 PM',
            placeName: 'Tribal Zaika Canteen / Wind & Waves',
            activity: 'Enjoy traditional MP lunch with views of the vast Upper Lake waters.',
            estimatedCost: '₹250',
            foodSuggestion: 'Dal Bafla Thali & Buttermilk',
            travelTime: '20 mins to State Museum',
          },
          {
            time: '03:30 PM',
            placeName: 'State Museum of Madhya Pradesh',
            placeSlug: 'state-museum',
            activity: 'Examine ancient Paramara stone sculptures, royal swords, and ancient coin collections.',
            estimatedCost: '₹20',
            travelTime: '25 mins to Manua Bhan Tekri',
          },
          {
            time: '05:30 PM',
            placeName: 'Manua Bhan Ki Tekri (Ropeway)',
            placeSlug: 'manuabhan-tekri',
            activity: 'Ascend via the ropeway cable car to witness the sunset over the entire Bhopal city skyline.',
            estimatedCost: '₹80',
            travelTime: '20 mins to dinner',
          },
          {
            time: '08:00 PM',
            placeName: 'The Lake View Bistro & Cafe',
            activity: 'Conclude your journey with an artisanal lakeside dinner, mocktails, and live acoustic music.',
            estimatedCost: '₹600',
            foodSuggestion: 'Wood-fired Pizza & Artisanal Coffee',
          }
        ]
      }
    ]
  },
  {
    id: 'bhopal-unesco-3-day',
    title: 'UNESCO Heritage & Ancient Marvels (3-Day Grand Tour)',
    description: 'An unforgettable 3-day deep dive covering two UNESCO World Heritage Sites (Sanchi & Bhimbetka), monolithic Bhojpur temple, and royal Bhopal.',
    daysCount: 3,
    budgetLevel: 'luxury',
    travelType: 'family',
    interests: ['History', 'Culture', 'Nature'],
    pace: 'relaxed',
    estimatedTotalCost: '₹8,000 - ₹14,000',
    featuredImage: 'https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&w=1200&q=80',
    days: [
      {
        day: 1,
        title: 'Bhopal City Heritage & Lakefront',
        theme: 'Nawabi Architecture & Culture',
        activities: [
          {
            time: '09:00 AM',
            placeName: 'Taj-ul-Masajid & Gauhar Mahal',
            placeSlug: 'taj-ul-masajid',
            activity: 'Private heritage tour of the Grand Mosque and royal lakefront palace.',
            estimatedCost: '₹300',
          },
          {
            time: '02:00 PM',
            placeName: 'MP Tribal Museum & Bharat Bhavan',
            placeSlug: 'tribal-museum',
            activity: 'Immerse in tribal art followed by contemporary gallery exhibitions.',
            estimatedCost: '₹150',
          },
          {
            time: '05:30 PM',
            placeName: 'Upper Lake Cruise & VIP Sunset Point',
            placeSlug: 'upper-lake',
            activity: 'Private motor cruiser ride on Bhojtal during golden hour.',
            estimatedCost: '₹500',
          }
        ]
      },
      {
        day: 2,
        title: 'UNESCO World Heritage: Sanchi Stupa & Udayagiri Caves',
        theme: 'Buddhist Art & Ancient Mauryan Majesty',
        activities: [
          {
            time: '08:30 AM',
            placeName: 'Drive to Sanchi (46 km via highway)',
            activity: 'Scenic countryside drive crossing the Tropic of Cancer monument marker.',
            estimatedCost: '₹1,200 (Cab)',
          },
          {
            time: '10:00 AM',
            placeName: 'The Great Sanchi Stupa #1 & ASI Museum',
            placeSlug: 'sanchi-stupa',
            activity: 'Guided exploration of the 3rd century BCE Ashokan stupa and intricate carved Toranas.',
            estimatedCost: '₹100',
          },
          {
            time: '01:30 PM',
            placeName: 'MPT Gateway Retreat Sanchi',
            activity: 'Relaxing royal lunch at the MP Tourism heritage restaurant.',
            estimatedCost: '₹600',
            foodSuggestion: 'Royal MP Thali',
          },
          {
            time: '03:30 PM',
            placeName: 'Udayagiri Rock-Cut Cave Sanctuaries',
            activity: 'Inspect the monumental 5th-century Gupta Varaha sculpture carved into solid cliff face.',
            estimatedCost: '₹50',
          }
        ]
      },
      {
        day: 3,
        title: 'UNESCO Bhimbetka Cave Art & Monolithic Bhojpur',
        theme: 'Prehistoric Rock Art & 11th-Century Monolith',
        activities: [
          {
            time: '09:00 AM',
            placeName: 'Bhimbetka Prehistoric Rock Shelters',
            placeSlug: 'bhimbetka-caves',
            activity: 'Discover 30,000-year-old Mesolithic hunting & dance paintings across sandstone cliffs.',
            estimatedCost: '₹150',
          },
          {
            time: '01:30 PM',
            placeName: 'MPT Highway Treat Bhojpur',
            activity: 'Traditional lunch along the Betwa River corridor.',
            estimatedCost: '₹400',
          },
          {
            time: '03:30 PM',
            placeName: 'Bhojpur Shiva Temple',
            placeSlug: 'bhojpur-temple',
            activity: 'Stand in awe before the massive 7.5-foot monolithic Shiva lingam and ancient quarry sketches.',
            estimatedCost: '₹50',
          },
          {
            time: '06:00 PM',
            placeName: 'Kerwa Dam Sunset Viewpoint',
            placeSlug: 'kerwa-dam',
            activity: 'Tea and serenity by the forest reservoir before heading back.',
            estimatedCost: '₹100',
          }
        ]
      }
    ]
  },
  {
    id: 'bhopal-foodie-trail',
    title: 'The Royal Bhopali Gastronomic Safari',
    description: 'A mouthwatering culinary expedition through Bhopal’s legendary breakfast joints, secret kebab alleys, artisanal lakeside cafes, and Nawabi kitchens.',
    daysCount: 1,
    budgetLevel: 'budget',
    travelType: 'friends',
    interests: ['Food', 'Culture', 'Street Food'],
    pace: 'fast',
    estimatedTotalCost: '₹1,200 - ₹2,000',
    featuredImage: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80',
    days: [
      {
        day: 1,
        title: 'Full Day Bhopal Foodie Odyssey',
        theme: 'From Morning Poha to Midnight Paan',
        activities: [
          {
            time: '08:00 AM',
            placeName: 'Manohar Dairy & Sweets',
            activity: 'Signature Bhopali Poha sprinkled with Ratlami sev and piping hot saffron Jalebis.',
            estimatedCost: '₹120',
            foodSuggestion: 'Poha Jalebi & Lassi',
          },
          {
            time: '11:00 AM',
            placeName: 'Haji Tea Stall & Sulemani Adda',
            activity: 'Digestive Sulaimani Chai with salted bakery biscuits near Old Bhopal Peer Gate.',
            estimatedCost: '₹40',
            foodSuggestion: 'Sulaimani Namak Chai',
          },
          {
            time: '01:30 PM',
            placeName: 'Padharo Sa / Manohar Restaurant',
            activity: 'Grand Malwa Dal Bafla feast soaked in desi ghee with churma and garlic dip.',
            estimatedCost: '₹300',
            foodSuggestion: 'Dal Bafla Thali',
          },
          {
            time: '05:00 PM',
            placeName: 'Lake View Sunset Cafe',
            activity: 'Cold brew, artisanal shakes, and loaded fries overlooking the vast Upper Lake.',
            estimatedCost: '₹250',
            foodSuggestion: 'Artisanal Coffee & Brownie Shake',
          },
          {
            time: '07:30 PM',
            placeName: 'Chatori Gali Kebabs & Gosht Korma',
            activity: 'Charcoal grilled seekh kebabs, rumali roti, and aromatic mutton korma.',
            estimatedCost: '₹350',
            foodSuggestion: 'Seekh Kebab, Korma & Roomali Roti',
          },
          {
            time: '09:30 PM',
            placeName: 'Tara Pan Palace / Shahi Paan Stall',
            activity: 'Finish the night with royal silver-coated Meetha Maghai Paan.',
            estimatedCost: '₹50',
            foodSuggestion: 'Bhopali Shahi Meetha Paan',
          }
        ]
      }
    ]
  }
];
