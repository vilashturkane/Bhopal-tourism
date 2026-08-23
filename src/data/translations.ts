export type Language = 'en' | 'hi';

export interface Translations {
  nav: {
    home: string;
    explore: string;
    map: string;
    planner: string;
    assistant: string;
    events: string;
    food: string;
    safety: string;
    dashboard: string;
    login: string;
    signup: string;
  };
  hero: {
    tagline: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    ctaExplore: string;
    ctaPlan: string;
    statsLakes: string;
    statsHeritage: string;
    statsRating: string;
    statsVisitors: string;
  };
  categories: {
    heading: string;
    subheading: string;
    heritage: string;
    lakes: string;
    nature: string;
    food: string;
    shopping: string;
    culture: string;
    family: string;
    hidden_gem: string;
  };
  featured: {
    heading: string;
    subheading: string;
    viewAll: string;
    viewDetails: string;
    openNow: string;
    duration: string;
  };
  recommendations: {
    heading: string;
    subheading: string;
    family: string;
    solo: string;
    couple: string;
    adventure: string;
    history: string;
    nature: string;
    food: string;
  };
  aiPlanner: {
    heading: string;
    subheading: string;
    badge: string;
    stepDays: string;
    stepBudget: string;
    stepTravelType: string;
    stepInterests: string;
    stepPace: string;
    generateBtn: string;
    editBtn: string;
    saveBtn: string;
    shareBtn: string;
    downloadBtn: string;
  };
  mapPreview: {
    heading: string;
    subheading: string;
    exploreFullMap: string;
    attractions: string;
    restaurants: string;
    hotels: string;
    hospitals: string;
    emergency: string;
  };
  food: {
    heading: string;
    subheading: string;
    viewAll: string;
    vegOnly: string;
    allFood: string;
    popularIn: string;
  };
  events: {
    heading: string;
    subheading: string;
    viewAll: string;
    viewEvent: string;
  };
  safety: {
    heading: string;
    subheading: string;
    emergencyAccess: string;
    hospitals: string;
    police: string;
    touristHelp: string;
    tips: string;
    callNow: string;
  };
  testimonials: {
    heading: string;
    subheading: string;
  };
  footer: {
    aboutTitle: string;
    aboutDesc: string;
    quickLinks: string;
    legal: string;
    privacy: string;
    terms: string;
    rights: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      explore: 'Explore',
      map: 'Map',
      planner: 'AI Trip Planner',
      assistant: 'AI Assistant',
      events: 'Events',
      food: 'Food',
      safety: 'Safety',
      dashboard: 'Dashboard',
      login: 'Sign In',
      signup: 'Sign Up',
    },
    hero: {
      tagline: 'Official Smart Tourism Guide',
      title: 'Discover the City of Lakes',
      subtitle: 'Explore Bhopal’s heritage, lakes, food, culture and hidden gems — all in one smart travel companion.',
      searchPlaceholder: 'Search Upper Lake, Sanchi, Bhimbetka, Poha Jalebi...',
      ctaExplore: 'Explore Bhopal',
      ctaPlan: 'Plan My Trip with AI',
      statsLakes: '17+ Lakes & Water Bodies',
      statsHeritage: '2 UNESCO Heritage Sites',
      statsRating: '4.9★ Traveler Rating',
      statsVisitors: '2M+ Annual Visitors',
    },
    categories: {
      heading: 'Quick Categories',
      subheading: 'Browse destinations tailored to your travel style and preferences',
      heritage: 'Heritage',
      lakes: 'Lakes',
      nature: 'Nature',
      food: 'Food & Dining',
      shopping: 'Shopping',
      culture: 'Culture & Art',
      family: 'Family',
      hidden_gem: 'Hidden Gems',
    },
    featured: {
      heading: 'Must-Visit Attractions',
      subheading: 'Iconic heritage landmarks, tranquil lakes, and prehistoric art in Bhopal',
      viewAll: 'View All Places',
      viewDetails: 'View Details',
      openNow: 'Open Now',
      duration: 'Duration',
    },
    recommendations: {
      heading: 'Recommended for You',
      subheading: 'Personalized travel collections curated for different travelers',
      family: 'Family',
      solo: 'Solo Explorer',
      couple: 'Couples',
      adventure: 'Adventure',
      history: 'History Buffs',
      nature: 'Nature Lovers',
      food: 'Foodies',
    },
    aiPlanner: {
      heading: 'Your Bhopal Trip, Planned by AI',
      subheading: 'Personalized multi-day itineraries crafted in seconds with smart routing and local food recommendations',
      badge: 'Powered by Gemini AI Engine',
      stepDays: 'Number of Days',
      stepBudget: 'Budget Preference',
      stepTravelType: 'Travel Companions',
      stepInterests: 'Interests & Vibes',
      stepPace: 'Travel Pace',
      generateBtn: 'Generate Smart Itinerary',
      editBtn: 'Customise Itinerary',
      saveBtn: 'Save to Dashboard',
      shareBtn: 'Share Itinerary',
      downloadBtn: 'Download PDF',
    },
    mapPreview: {
      heading: 'Interactive City Map',
      subheading: 'Find attractions, heritage sites, authentic diners, and emergency points at a glance',
      exploreFullMap: 'Explore Full Map View',
      attractions: 'Attractions',
      restaurants: 'Food & Cafes',
      hotels: 'Hotels',
      hospitals: 'Hospitals',
      emergency: 'Emergency Points',
    },
    food: {
      heading: 'Taste of Bhopal',
      subheading: 'From royal Nawabi feasts to iconic morning Poha Jalebi and lakeside cafes',
      viewAll: 'Explore All Food',
      vegOnly: 'Vegetarian Only',
      allFood: 'All Delicacies',
      popularIn: 'Famous In',
    },
    events: {
      heading: 'Upcoming Events & Festivals',
      subheading: 'Cultural festivals, literature summits, art fairs, and water sports in Bhopal',
      viewAll: 'View All Events',
      viewEvent: 'View Event Details',
    },
    safety: {
      heading: 'Travel Safely in Bhopal',
      subheading: 'Verified helplines, hospital emergency centers, and essential safety guidelines',
      emergencyAccess: '24/7 National Emergency (112)',
      hospitals: 'Major Hospitals & Trauma Centers',
      police: 'Police Assistance & Booths',
      touristHelp: 'MP Tourism Helpline',
      tips: 'Smart Travel Guidelines',
      callNow: 'Call Now',
    },
    testimonials: {
      heading: 'Loved by Travelers',
      subheading: 'Read what explorers and researchers say about their journey through Bhopal',
    },
    footer: {
      aboutTitle: 'Bhopal Smart Tourism',
      aboutDesc: 'Your intelligent companion to exploring Bhopal, Madhya Pradesh — the City of Lakes, UNESCO heritage treasures, and vibrant culture.',
      quickLinks: 'Quick Links',
      legal: 'Legal & Safety',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      rights: 'All rights reserved. Madhya Pradesh Tourism companion platform.',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      explore: 'घूमें (एक्सप्लोर)',
      map: 'नक्शा',
      planner: 'एआई ट्रिप प्लानर',
      assistant: 'एआई सहायक',
      events: 'कार्यक्रम व उत्सव',
      food: 'खान-पान',
      safety: 'सुरक्षा',
      dashboard: 'डैशबोर्ड',
      login: 'लॉग इन',
      signup: 'साइन अप',
    },
    hero: {
      tagline: 'आधिकारिक स्मार्ट पर्यटन गाइड',
      title: 'झीलों की नगरी भोपाल में आपका स्वागत है',
      subtitle: 'भोपाल की ऐतिहासिक धरोहर, सुरम्य झीलें, शाही स्वाद और संस्कृति — सब कुछ एक स्मार्ट यात्रा साथी में।',
      searchPlaceholder: 'बड़ा तालाब, सांची, भीमबेटका, पोहा जलेबी खोजें...',
      ctaExplore: 'भोपाल घूमें',
      ctaPlan: 'एआई से यात्रा प्लान करें',
      statsLakes: '17+ खूबसूरत झीलें',
      statsHeritage: '2 यूनेस्को विश्व धरोहर',
      statsRating: '4.9★ यात्री रेटिंग',
      statsVisitors: '20 लाख+ वार्षिक पर्यटक',
    },
    categories: {
      heading: 'प्रमुख श्रेणियां',
      subheading: 'अपनी पसंद और यात्रा शैली के अनुसार आकर्षण चुनें',
      heritage: 'धरोहर',
      lakes: 'झीलें व ताल',
      nature: 'प्रकृति व वन्यजीव',
      food: 'खान-पान व स्वाद',
      shopping: 'शॉपिंग व हस्तशिल्प',
      culture: 'कला व संस्कृति',
      family: 'पारिवारिक',
      hidden_gem: 'अनोखी जगहें',
    },
    featured: {
      heading: 'प्रमुख दर्शनीय स्थल',
      subheading: 'भोपाल के सबसे प्रसिद्ध ऐतिहासिक स्थल, झीलें और विश्व धरोहर',
      viewAll: 'सभी स्थल देखें',
      viewDetails: 'विवरण देखें',
      openNow: 'खुला है',
      duration: 'अनुमानित समय',
    },
    recommendations: {
      heading: 'आपके लिए अनुशंसित',
      subheading: 'विभिन्न प्रकार के यात्रियों के लिए विशेष रूप से तैयार की गई सूचियां',
      family: 'परिवार',
      solo: 'एकल यात्रा (सोलो)',
      couple: 'युगल यात्रा',
      adventure: 'रोमांच',
      history: 'इतिहास प्रेमी',
      nature: 'प्रकृति प्रेमी',
      food: 'स्वाद के शौकीन',
    },
    aiPlanner: {
      heading: 'आपकी भोपाल यात्रा, एआई द्वारा नियोजित',
      subheading: 'कुछ ही सेकंड में व्यक्तिगत दिन-वार यात्रा कार्यक्रम, बजट और स्थानीय भोजन सुझाव प्राप्त करें',
      badge: 'जेमिनी एआई द्वारा संचालित',
      stepDays: 'दिनों की संख्या',
      stepBudget: 'बजट',
      stepTravelType: 'सहयात्री',
      stepInterests: 'रुचियां व प्राथमिकताएं',
      stepPace: 'यात्रा की गति',
      generateBtn: 'स्मार्ट यात्रा कार्यक्रम बनाएं',
      editBtn: 'संशोधित करें',
      saveBtn: 'डैशबोर्ड में सहेजें',
      shareBtn: 'शेयर करें',
      downloadBtn: 'पीडीएफ डाउनलोड',
    },
    mapPreview: {
      heading: 'इंटरएक्टिव शहर का नक्शा',
      subheading: 'आकर्षण, धरोहर स्थल, प्रसिद्ध रेस्टोरेंट और आपातकालीन केंद्र एक नज़र में देखें',
      exploreFullMap: 'पूरा नक्शा देखें',
      attractions: 'पर्यटन स्थल',
      restaurants: 'रेस्तरां व कैफे',
      hotels: 'होटल',
      hospitals: 'अस्पताल',
      emergency: 'आपातकालीन केंद्र',
    },
    food: {
      heading: 'भोपाल का अनूठा स्वाद',
      subheading: 'सुबह के पोहा जलेबी से लेकर नवाबी कोरमा, कबाब और झीलों के किनारे आधुनिक कैफे',
      viewAll: 'सभी व्यंजन देखें',
      vegOnly: 'केवल शाकाहारी',
      allFood: 'सभी व्यंजन',
      popularIn: 'प्रसिद्ध स्थान',
    },
    events: {
      heading: 'आगामी कार्यक्रम व उत्सव',
      subheading: 'सांस्कृतिक उत्सव, साहित्य सम्मेलन, शिल्प मेले और जल क्रीड़ा महोत्सव',
      viewAll: 'सभी कार्यक्रम देखें',
      viewEvent: 'कार्यक्रम विवरण',
    },
    safety: {
      heading: 'भोपाल में सुरक्षित यात्रा',
      subheading: 'सत्यापित हेल्पलाइन, प्रमुख अस्पताल आपातकालीन केंद्र और आवश्यक सुरक्षा निर्देश',
      emergencyAccess: '24/7 राष्ट्रीय आपातकालीन नंबर (112)',
      hospitals: 'प्रमुख अस्पताल व ट्रॉमा सेंटर',
      police: 'पुलिस सहायता केंद्र',
      touristHelp: 'म.प्र. पर्यटन हेल्पलाइन',
      tips: 'स्मार्ट यात्रा सुझाव',
      callNow: 'कॉल करें',
    },
    testimonials: {
      heading: 'यात्रियों के अनुभव',
      subheading: 'जानिए भोपाल की यात्रा करने वाले शोधकर्ताओं और पर्यटकों की राय',
    },
    footer: {
      aboutTitle: 'भोपाल स्मार्ट पर्यटन',
      aboutDesc: 'झीलों की नगरी भोपाल, यूनेस्को विश्व धरोहरों और समृद्ध संस्कृति की खोज के लिए आपका एआई साथी।',
      quickLinks: 'त्वरित लिंक',
      legal: 'कानूनी व सुरक्षा',
      privacy: 'गोपनीयता नीति',
      terms: 'सेवा की शर्तें',
      rights: 'सर्वाधिकार सुरक्षित। मध्य प्रदेश पर्यटन डिजिटल साथी।',
    },
  },
};
