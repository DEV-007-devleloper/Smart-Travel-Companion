export interface EmergencyContact {
  id: string;
  service: string;
  category: 'Police' | 'Ambulance' | 'Fire' | 'Tourist Helpline' | 'Disaster' | 'Women Helpline';
  number: string;
  description: string;
  availableHours: string;
  isTollFree: boolean;
  priority: 'emergency' | 'support';
}

export interface GeneralSafetyTip {
  id: string;
  title: string;
  category: 'Valuables' | 'Crowds' | 'Transport' | 'Etiquette & Law' | 'Health & Climate' | 'Scam Prevention';
  description: string;
  iconType: 'shield' | 'alert' | 'wallet' | 'users' | 'car' | 'file-text' | 'sun' | 'phone';
}

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: 'police-national',
    service: 'National Emergency / Police Control Room',
    category: 'Police',
    number: '112',
    description: 'Unified national emergency helpline for immediate police response in Varanasi.',
    availableHours: '24/7 (Toll-Free)',
    isTollFree: true,
    priority: 'emergency'
  },
  {
    id: 'police-varanasi',
    service: 'Varanasi Police Helpline',
    category: 'Police',
    number: '100',
    description: 'Direct police control room line for local precinct dispatch.',
    availableHours: '24/7',
    isTollFree: true,
    priority: 'emergency'
  },
  {
    id: 'ambulance-national',
    service: 'Medical Ambulance & Emergency Health',
    category: 'Ambulance',
    number: '108',
    description: 'National emergency ambulance response service with GPS-enabled fleet in Varanasi.',
    availableHours: '24/7 (Toll-Free)',
    isTollFree: true,
    priority: 'emergency'
  },
  {
    id: 'fire-dept',
    service: 'Fire & Rescue Service',
    category: 'Fire',
    number: '101',
    description: 'Varanasi Fire Control Station for fire hazard, structural, or ghat rescue operations.',
    availableHours: '24/7 (Toll-Free)',
    isTollFree: true,
    priority: 'emergency'
  },
  {
    id: 'tourist-helpline',
    service: 'Incredible India Tourist Helpline (Multi-language)',
    category: 'Tourist Helpline',
    number: '1363',
    description: 'Ministry of Tourism 24x7 toll-free helpline providing guidance in 12 languages (including English, Hindi, German, French, Spanish, Japanese).',
    availableHours: '24/7 (Toll-Free)',
    isTollFree: true,
    priority: 'support'
  },
  {
    id: 'up-tourist-police',
    service: 'UP Tourism Police & Assistance Varanasi',
    category: 'Tourist Helpline',
    number: '+91-542-2505030',
    description: 'Dedicated Tourism Police Station located at Dashashwamedh / Cantt for tourist grievance redressal and lost articles.',
    availableHours: '8:00 AM – 10:00 PM',
    isTollFree: false,
    priority: 'support'
  },
  {
    id: 'women-helpline',
    service: 'Women PowerLine (UP Police)',
    category: 'Women Helpline',
    number: '1090',
    description: 'Confidential women safety, cyber harassment, and immediate protection line.',
    availableHours: '24/7 (Toll-Free)',
    isTollFree: true,
    priority: 'support'
  },
  {
    id: 'traffic-police',
    service: 'Varanasi Traffic Police Control Room',
    category: 'Police',
    number: '+91-542-2502525',
    description: 'Information regarding ghat no-vehicle zones, tow assistance, and route detours.',
    availableHours: '24/7',
    isTollFree: false,
    priority: 'support'
  }
];

export const GENERAL_SAFETY_TIPS: GeneralSafetyTip[] = [
  {
    id: 'valuables-secure',
    title: 'Keep Valuables Secure',
    category: 'Valuables',
    description: 'Wear backpacks on the front in high-density ghat alleys (Gali routes) and use zippered internal pockets for passports, cards, and phones.',
    iconType: 'wallet'
  },
  {
    id: 'crowd-awareness',
    title: 'Stay Vigilant in Peak Crowds',
    category: 'Crowds',
    description: 'During Ganga Aarti (18:00–19:30) and Kashi Corridor rush hours, designate an easily identifiable physical meeting point with travel companions in case of separation.',
    iconType: 'users'
  },
  {
    id: 'auth-transport',
    title: 'Use Authorized Transportation',
    category: 'Transport',
    description: 'Prefer pre-paid taxi booths at Varanasi Cantt Railway Station and Lal Bahadur Shastri Airport. For boat rides, confirm government-fixed rates before boarding from certified boatmen.',
    iconType: 'car'
  },
  {
    id: 'isolated-areas',
    title: 'Avoid Unlit Isolated Alleys Late Night',
    category: 'Etiquette & Law',
    description: 'Stick to well-lit riverfront ghats (Assi to Rajghat) and main roads after 10:00 PM. Avoid unlit labyrinth alleys without a verified licensed guide.',
    iconType: 'shield'
  },
  {
    id: 'important-documents',
    title: 'Keep Document Backups',
    category: 'Etiquette & Law',
    description: 'Store digital copies (DigiLocker / offline photos) of IDs, hotel booking cards, and visa stamps. Carry only photocopies for daily market shopping.',
    iconType: 'file-text'
  },
  {
    id: 'health-hydration',
    title: 'Drink Bottled/Purified Water',
    category: 'Health & Climate',
    description: 'Drink only sealed mineral water or RO filtered water. Avoid untreated tap water or open ice cubes, especially during hot summer and monsoon months.',
    iconType: 'sun'
  },
  {
    id: 'scam-avoidance',
    title: 'Decline Unsolicited Guides / Wood Donation Solicitations',
    category: 'Scam Prevention',
    description: 'Politely refuse individuals offering "special backdoor temple entry" or requesting "charity cremation wood donations" at Manikarnika Ghat. Official guides carry UP Tourism photo ID badges.',
    iconType: 'alert'
  }
];
