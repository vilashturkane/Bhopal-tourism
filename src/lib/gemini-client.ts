import { Itinerary, ActivityItem } from '@/types';
import { placesData } from '@/data/places';

export interface PlannerPromptOptions {
  days: number;
  budget: 'budget' | 'moderate' | 'luxury';
  travelType: 'solo' | 'family' | 'couple' | 'friends';
  interests: string[];
  pace: 'relaxed' | 'balanced' | 'fast';
}

/**
 * =========================================================================
 * GEMINI API INTEGRATION ARCHITECTURE
 * =========================================================================
 * 
 * TODO: To connect real Google Gemini API:
 * 1. Store your GEMINI_API_KEY in `.env.local` (Server-side only).
 * 2. Create a Next.js Server Action or API Route (`src/app/api/generate-itinerary/route.ts`).
 * 3. Use `@google/genai` or `@google/generative-ai` to query `gemini-1.5-pro` or `gemini-2.0-flash`.
 * 4. Pass structured JSON schema to Gemini for typed responses.
 * 
 * Example Server API call:
 * ```ts
 * const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
 * const response = await ai.models.generateContent({
 *   model: 'gemini-2.0-flash',
 *   contents: prompt,
 *   config: { responseMimeType: 'application/json' }
 * });
 * ```
 */

export async function generateSmartItinerary(options: PlannerPromptOptions): Promise<Itinerary> {
  // Simulate intelligent AI processing time
  await new Promise((resolve) => setTimeout(resolve, 1400));

  const { days, budget, travelType, interests, pace } = options;

  // Filter relevant attractions based on user interests
  const matchingPlaces = placesData.filter((place) => {
    if (interests.length === 0) return true;
    return place.tags.some((tag) =>
      interests.some((interest) => interest.toLowerCase().includes(tag.toLowerCase()))
    ) || place.audience.includes(travelType as any);
  });

  const pool = matchingPlaces.length >= 4 ? matchingPlaces : placesData;

  const costMultiplier = budget === 'budget' ? 1 : budget === 'moderate' ? 2.2 : 4.5;
  const activitiesPerDay = pace === 'relaxed' ? 3 : pace === 'balanced' ? 4 : 5;

  const daySchedules = [];

  for (let d = 1; d <= days; d++) {
    const dayActivities: ActivityItem[] = [];
    const startIndex = ((d - 1) * activitiesPerDay) % pool.length;

    // Morning breakfast activity
    if (d === 1) {
      dayActivities.push({
        time: '08:30 AM',
        placeName: 'Manohar Dairy & Restaurant',
        activity: 'Enjoy authentic Bhopal Poha topped with Ratlami sev and fresh saffron Jalebis.',
        estimatedCost: `₹${Math.round(80 * costMultiplier)}`,
        foodSuggestion: 'Poha Jalebi & Kadak Masala Chai',
        travelTime: '15 mins',
      });
    } else if (d === 2) {
      dayActivities.push({
        time: '08:00 AM',
        placeName: 'Kalyan Cafe / Old Bhopal Adda',
        activity: 'Morning tea with warm samosa, bun muska, and spicy poha.',
        estimatedCost: `₹${Math.round(70 * costMultiplier)}`,
        foodSuggestion: 'Sulaimani Tea & Samosa Chaat',
        travelTime: '20 mins',
      });
    } else {
      dayActivities.push({
        time: '08:30 AM',
        placeName: 'Lake View Promenade Cafe',
        activity: 'Lakeside breakfast with scenic morning water views.',
        estimatedCost: `₹${Math.round(150 * costMultiplier)}`,
        foodSuggestion: 'Artisan Coffee & Breakfast Platter',
        travelTime: '15 mins',
      });
    }

    // Midday sightseeing
    const place1 = pool[startIndex % pool.length];
    dayActivities.push({
      time: '10:30 AM',
      placeName: place1.name,
      placeSlug: place1.slug,
      activity: `Explore ${place1.shortDescription}`,
      estimatedCost: place1.entryFee,
      travelTime: '20 mins',
    });

    // Lunch
    dayActivities.push({
      time: '01:30 PM',
      placeName: 'Royal Bhopali Dining / MPT Restaurant',
      activity: 'Traditional MP lunch featuring local regional specialties.',
      estimatedCost: `₹${Math.round(250 * costMultiplier)}`,
      foodSuggestion: d % 2 === 0 ? 'Bhopali Gosht Korma / Mughlai Platter' : 'Malwa Dal Bafla & Churma Thali',
      travelTime: '20 mins',
    });

    // Afternoon / Sunset attraction
    const place2 = pool[(startIndex + 1) % pool.length];
    dayActivities.push({
      time: '04:30 PM',
      placeName: place2.name,
      placeSlug: place2.slug,
      activity: `Experience ${place2.thingsToDo[0] || place2.shortDescription}`,
      estimatedCost: place2.entryFee,
      travelTime: '15 mins',
    });

    // Evening dinner / cultural experience
    dayActivities.push({
      time: '07:30 PM',
      placeName: d === 1 ? 'Chatori Gali Food Trail' : 'VIP Road Waterfront Bistro',
      activity: 'Night stroll, street food tasting, and royal silver-leaf paan.',
      estimatedCost: `₹${Math.round(200 * costMultiplier)}`,
      foodSuggestion: 'Charcoal Seekh Kebabs & Shahi Meetha Paan',
    });

    daySchedules.push({
      day: d,
      title: d === 1 ? 'Lakes & Royal City Foundations' : d === 2 ? 'UNESCO Art & Tribal Odyssey' : `Day ${d}: Hidden Gems & Nature Reserves`,
      theme: d === 1 ? 'Heritage & Waterfront' : d === 2 ? 'Prehistoric & Cultural' : 'Adventure & Tranquility',
      activities: dayActivities,
    });
  }

  const totalCost = days * (budget === 'budget' ? 1200 : budget === 'moderate' ? 2800 : 6500);

  return {
    id: `ai-itinerary-${Date.now()}`,
    title: `${days}-Day ${travelType.charAt(0).toUpperCase() + travelType.slice(1)} Bhopal Explorer`,
    description: `AI-customized ${pace} journey curated for ${travelType} travelers focusing on ${interests.join(', ') || 'top sights'}.`,
    daysCount: days,
    budgetLevel: budget,
    travelType,
    interests,
    pace,
    estimatedTotalCost: `₹${totalCost.toLocaleString('en-IN')}`,
    featuredImage: pool[0]?.featuredImage || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    days: daySchedules,
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedPlaces?: string[];
  suggestedFood?: string[];
}

/**
 * AI Assistant Chat Dispatcher
 * TODO: Hook into Gemini API endpoint via Server Action / API Route
 */
export async function getAIAssistantResponse(query: string, lang: 'en' | 'hi'): Promise<ChatMessage> {
  await new Promise((res) => setTimeout(res, 900));

  const lower = query.toLowerCase();

  if (lower.includes('2 din') || lower.includes('2 day') || lower.includes('दो दिन')) {
    return {
      id: `bot-${Date.now()}`,
      sender: 'assistant',
      text: lang === 'hi' 
        ? 'भोपाल में 2 दिन के लिए बेहतरीन योजना:\n\n📍 **दिन 1**: सुबह मनोहर डेयरी में पोहा-जलेबी ➔ ताज-उल-मसाजिद ➔ गौहर महल ➔ बड़ा तालाब (भोजताल) में सूर्यास्त बोटिंग ➔ चटोरी गली में कबाब और मीठा पान।\n\n📍 **दिन 2**: सुबह वन विहार में साइकिल सफारी ➔ जनजातीय संग्रहालय (Tribal Museum) ➔ दोपहर में सांची स्तूप (UNESCO) या मनुआभान टेकरी रोपवे ➔ लेक व्यू कैफे में डिनर।'
        : 'Here is an ideal 2-Day Bhopal itinerary:\n\n📍 **Day 1**: Morning Poha-Jalebi at Manohar Dairy ➔ Taj-ul-Masajid ➔ Gauhar Mahal ➔ Sunset boating at Upper Lake (Bhojtal) ➔ Night street food trail at Chatori Gali.\n\n📍 **Day 2**: Morning cycling safari at Van Vihar National Park ➔ MP Tribal Museum ➔ Excursion to UNESCO Sanchi Stupa or Manua Bhan Tekri ropeway ➔ Lakeside dinner at VIP Road.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedPlaces: ['upper-lake', 'van-vihar', 'tribal-museum', 'sanchi-stupa', 'taj-ul-masajid'],
      suggestedFood: ['poha-jalebi', 'chatori-gali-kebabs', 'sulaimani-chai'],
    };
  }

  if (lower.includes('food') || lower.includes('खाना') || lower.includes('kya khau') || lower.includes('dish') || lower.includes('poha')) {
    return {
      id: `bot-${Date.now()}`,
      sender: 'assistant',
      text: lang === 'hi'
        ? 'भोपाल के ये 5 स्वाद आपको ज़रूर चखने चाहिए:\n\n1. **पोहा-जलेबी**: मनोहर डेयरी या कल्याण कैफे (सुबह 7 से 11)\n2. **भोपाली गोश्त कोरमा**: हकीम होटल या जमील होटल\n3. **चटोरी गली के सीख कबाब**: पुराने शहर में शाम को\n4. **सुलेमानी नमक वाली चाय**: हाजी टी स्टॉल, पीर गेट\n5. **मावा बाटी व मीठा पान**: न्यू मार्केट व इकबाल मैदान।'
        : 'Must-try iconic culinary gems of Bhopal:\n\n1. **Poha Jalebi**: Manohar Dairy or VIP Road stalls (7 AM – 11 AM)\n2. **Bhopali Gosht Korma**: Hakeem Hotel or Jameel Restaurant\n3. **Chatori Gali Seekh Kebabs**: Melting charcoal-grilled kebabs in Old Bhopal\n4. **Sulaimani & Salted Chai**: Haji Tea Stall at Peer Gate\n5. **Mawa Bati & Shahi Paan**: Tara Pan Palace & New Market sweet shops.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedFood: ['poha-jalebi', 'bhopali-gosht-korma', 'chatori-gali-kebabs', 'sulaimani-chai', 'mawa-bati'],
    };
  }

  if (lower.includes('family') || lower.includes('परिवार') || lower.includes('bache') || lower.includes('kids')) {
    return {
      id: `bot-${Date.now()}`,
      sender: 'assistant',
      text: lang === 'hi'
        ? 'परिवार और बच्चों के साथ भोपाल में घूमने के लिए शीर्ष 4 सुरक्षित और मनोरंजक जगहें:\n\n🌿 **वन विहार राष्ट्रीय उद्यान**: खुली हवा में सुरक्षित साइकिलिंग व वन्यजीव दर्शन।\n⛵ **बड़ा तालाब बोट क्लब**: स्पीड बोट व पैडल बोटिंग।\n🎨 **म.प्र. जनजातीय संग्रहालय**: बच्चों के लिए विशाल जीवन-आकार जनजातीय घर और रंग-बिरंगी कला।\n🚡 **मनुआभान टेकरी**: रोपवे (केबल कार) की सवारी और शहर का सुंदर विहंगम दृश्य।'
        : 'Top 4 family & kid-friendly destinations in Bhopal:\n\n🌿 **Van Vihar National Park**: Safe open safari, bicycle rentals, and tigers/deer spotting along the lake.\n⛵ **Upper Lake Boat Club**: Exciting speed boats, cruise rides, and promenade gardens.\n🎨 **MP Tribal Museum**: Mesmerizing life-size tribal houses, interactive art, and open amphitheatre.\n🚡 **Manua Bhan Ki Tekri**: Fun cable-car ropeway ride with 360° panoramic city views.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedPlaces: ['van-vihar', 'upper-lake', 'tribal-museum', 'manuabhan-tekri'],
    };
  }

  if (lower.includes('hidden') || lower.includes('gem') || lower.includes('अनोखी') || lower.includes('secret')) {
    return {
      id: `bot-${Date.now()}`,
      sender: 'assistant',
      text: lang === 'hi'
        ? 'भोपाल के शीर्ष 4 हिडन जेम्स (Hidden Gems):\n\n1. **शौकत महल व सदर मंज़िल**: भोपाल के पुराने शहर में अनोखी फ्रेंच गोथिक वास्तुकला।\n2. **केरवा डैम जिप-लाइन**: भारत की सबसे लंबी ट्विन जिप-लाइन और शांत जंगल के रास्ते।\n3. **उदयगिरि की गुफाएं** (सांची के पास): 5वीं शताब्दी की विशाल वराह मूर्तिकला।\n4. **मनुआभान की टेकरी**: सूर्यास्त के समय शहर का सबसे खूबसूरत 360-डिग्री दृश्य।'
        : 'Top 4 Hidden Gems in & around Bhopal:\n\n1. **Shaukat Mahal & Sadar Manzil**: Extraordinary French Gothic & Indo-Saracenic palace in Old Bhopal.\n2. **Kerwa Dam Zip-line**: One of India’s longest twin zip-lines over forest waters.\n3. **Udayagiri Cave Sanctuaries**: Monumental 5th-century Gupta Varaha rock reliefs near Sanchi.\n4. **Manua Bhan Ki Tekri**: Scenic ropeway and golden hour skyline views away from crowded spots.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedPlaces: ['shaukat-mahal', 'kerwa-dam', 'manuabhan-tekri', 'bhimbetka-caves'],
    };
  }

  // Default response
  return {
    id: `bot-${Date.now()}`,
    sender: 'assistant',
    text: lang === 'hi'
      ? `भोपाल यात्रा से जुड़े आपके सवाल के लिए सुझाव:\n\nभोपाल "झीलों की नगरी" है जहां 11वीं सदी के राजा भोज के बड़ा तालाब से लेकर यूनेस्को विश्व धरोहर सांची और भीमबेटका मौजूद हैं।\n\nआप मुझसे किसी भी जगह का समय, टिकट शुल्क, बजट टूर प्लान, या स्थानीय स्वाद के बारे में पूछ सकते हैं!`
      : `Bhopal, the "City of Lakes", offers a magical blend of ancient heritage (UNESCO Sanchi & Bhimbetka), royal Nawabi palaces, tranquil lakes, and rich culinary traditions.\n\nFeel free to ask me for custom itineraries, timings, budget advice, street food locations, or emergency safety help!`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    suggestedPlaces: ['upper-lake', 'sanchi-stupa', 'bhimbetka-caves', 'taj-ul-masajid'],
  };
}
