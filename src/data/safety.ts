import { EmergencyContact } from '@/types';

export const emergencyContacts: EmergencyContact[] = [
  {
    id: 'unified-emergency',
    name: 'National Emergency Response (All in One)',
    type: 'emergency',
    number: '112',
    available: '24/7 Toll-Free',
    description: 'Universal emergency contact for immediate Police, Fire, and Ambulance response across Madhya Pradesh.',
    badge: 'National Helpline',
  },
  {
    id: 'police-control',
    name: 'Bhopal City Police Control Room',
    type: 'police',
    number: '100 / 0755-2555555 [Verified City Control]',
    address: 'Police Headquarters, Jahangirabad, Bhopal',
    available: '24 Hours',
    description: 'Direct assistance for crime reporting, tourist distress, lost items, and traffic emergencies in Bhopal city limits.',
    badge: 'Police',
  },
  {
    id: 'ambulance-service',
    name: 'Emergency Medical & Ambulance (Janani & Trauma)',
    type: 'hospital',
    number: '108 / 102',
    available: '24/7 Immediate Dispatch',
    description: 'Government free emergency ambulance service with on-board paramedic support for critical care.',
    badge: 'Medical',
  },
  {
    id: 'women-safety',
    name: 'MP Women Helpline & Nirbhaya Squad',
    type: 'helpline',
    number: '1090',
    available: '24/7 Dedicated Support',
    description: 'Dedicated women safety assistance, proactive patrol response, and harassment grievance cell.',
    badge: 'Women Safety',
  },
  {
    id: 'tourist-helpline',
    name: 'Madhya Pradesh Tourism Official Helpline',
    type: 'tourist_assistance',
    number: '1800-233-7777 [Official MP Tourism]',
    address: 'Paryatan Bhawan, Bhadbhada Road, Bhopal',
    available: '8:00 AM - 10:00 PM (Daily)',
    description: 'Official tourism assistance for hotel verification, itinerary queries, licensed guide verification, and complaints.',
    badge: 'Tourism Dept',
  },
  {
    id: 'railway-helpline',
    name: 'Indian Railways Tourist & Security Helpline',
    type: 'helpline',
    number: '139',
    available: '24 Hours (RailMadad)',
    description: 'Assistance for train inquiries, station security, medical emergencies on trains, and baggage queries at Bhopal / Rani Kamlapati stations.',
    badge: 'Railways',
  }
];

export const majorHospitals = [
  {
    name: 'AIIMS Bhopal (All India Institute of Medical Sciences)',
    address: 'Saket Nagar, AIIMS Campus, Bhopal - 462020',
    phone: '0755-2672355 / Trauma Center (24/7)',
    type: 'Apex Government Super-Specialty Hospital',
  },
  {
    name: 'Hamidia Hospital & GMC Trauma Center',
    address: 'Royal Market, Sultania Road, Bhopal - 462001',
    phone: '0755-2540222 / 24/7 Emergency Casualty',
    type: 'Central Government Hospital (Near Old City)',
  },
  {
    name: 'Bansal Hospital (Super Specialty)',
    address: 'Chuna Bhatti, Shahpura, Bhopal - 462016',
    phone: '0755-4086000 / 24/7 Emergency Ambulance',
    type: 'Private Multi-Specialty & NABH Accredited',
  },
  {
    name: 'Chirayu Health City',
    address: 'Bhopal-Indore Highway, Bairagarh, Bhopal',
    phone: '0755-2709000 / 24/7 Emergency',
    type: 'Multi-Specialty Medical Complex',
  }
];

export const touristAssistanceBooths = [
  {
    location: 'Upper Lake Boat Club Tourist Kiosk',
    timing: '8:00 AM - 8:30 PM',
    services: 'Guide booking, Lake safety vests oversight, Lost & Found',
  },
  {
    location: 'Rani Kamlapati World-Class Railway Station Tourist Lounge',
    timing: '24 Hours',
    services: 'Prepaid taxi booking, city maps, tourism information',
  },
  {
    location: 'Sanchi Stupa ASI Facilitation Center',
    timing: '6:30 AM - 6:30 PM',
    services: 'Licensed ASI guides, audio headsets, baggage lockers',
  }
];

export const safetyTips = [
  {
    title: 'Safe Commute & Metered Transit',
    tip: 'Use registered app-based cabs (Uber, Ola) or government prepaid auto-rickshaw booths at Bhopal Junction and Rani Kamlapati Railway Stations for transparent fares.',
  },
  {
    title: 'Water Safety at Upper Lake & Dams',
    tip: 'Always wear certified life-jackets during boating. Adhere strictly to signboards prohibiting swimming near deep reservoir spillways at Kerwa and Kaliyasot dams.',
  },
  {
    title: 'Wildlife Caution in Van Vihar & Forest Zones',
    tip: 'Do not feed animals or step off designated cycling tracks in Van Vihar National Park. Maintain quiet in birding zones and keep car windows up in open safari sectors.',
  },
  {
    title: 'Respect Cultural & Religious Dress Codes',
    tip: 'When visiting religious sanctuaries like Taj-ul-Masajid, Bhojpur Temple, or Jain shrines, wear modest attire covering shoulders and knees, and remove footwear at designated counters.',
  },
  {
    title: 'Street Food Hygiene',
    tip: 'Relish Bhopal’s delicious street food at well-patronized stalls (such as Chatori Gali or New Market) serving piping hot preparations, and prefer sealed bottled or purified water.',
  }
];
