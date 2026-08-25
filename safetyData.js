/**
 * SAFARNAMA - Emergency Helplines, Real-time Safety Guidelines & Weather Data
 */

export const emergencyHelplines = [
  {
    category: 'National Emergency',
    number: '112',
    name: 'National Unified Emergency Helpline',
    desc: 'Police, Fire, Ambulance 24x7 all over India',
    icon: '🚨',
    priority: 'urgent'
  },
  {
    category: 'Medical & Ambulance',
    number: '108',
    name: 'Emergency Medical & Mountain Ambulance',
    desc: 'SDRF medical evacuation and paramedic assistance across Uttarakhand Char Dham routes',
    icon: '🚑',
    priority: 'urgent'
  },
  {
    category: 'State Disaster Control',
    number: '1070',
    name: 'Uttarakhand State Disaster Management (USDMA)',
    desc: 'State Emergency Operations Centre (SEOC) for landslide, roadblock, and cloudburst response',
    icon: '🛡️',
    priority: 'high'
  },
  {
    category: 'Char Dham Pilgrim Helpline',
    number: '1364',
    name: 'Uttarakhand Tourism Toll Free Helpdesk',
    desc: 'Registration verification, biometric token info, weather updates and slot inquiries',
    icon: '🕉️',
    priority: 'high'
  },
  {
    category: 'District Disaster Helpline',
    number: '1077',
    name: 'District Disaster Management Cell (DDMC)',
    desc: 'Localized control rooms at Rudraprayag, Chamoli, Uttarkashi and Tehri',
    icon: '📞',
    priority: 'medium'
  },
  {
    category: 'Fire Service',
    number: '101',
    name: 'Fire & Rescue Emergency',
    desc: 'Himalayan wild-fire and base camp fire safety units',
    icon: '🚒',
    priority: 'medium'
  },
  {
    category: 'Cyber Crime Helpline',
    number: '1930',
    name: 'National Cyber Financial Fraud Reporting',
    desc: 'Report fake helicopter ticket portals and online yatra scams immediately',
    icon: '🔒',
    priority: 'medium'
  },
  {
    category: 'Kedarnath Base (Rudraprayag)',
    number: '01364-233727',
    name: 'Rudraprayag Control Room (Sonprayag / Kedarnath)',
    desc: 'Sonprayag shuttle, trek route status & emergency SDRF team',
    icon: '⛰️',
    priority: 'high'
  },
  {
    category: 'Badrinath Base (Chamoli)',
    number: '01372-252187',
    name: 'Chamoli District Emergency Control (Joshimath / Badrinath)',
    desc: 'NH-58 clearance, border roads organisation (BRO) highway updates',
    icon: '🏔️',
    priority: 'high'
  }
];

export const weatherWatchData = [
  {
    id: 'kedarnath-weather',
    location: 'Kedarnath Shrine',
    altitude: '3,583 m',
    temp: '4°C',
    condition: 'Partly Cloudy & Chilly',
    rainRisk: '20%',
    wind: '14 km/h NW',
    visibility: '8 km',
    roadStatus: 'Clear via Sonprayag Trek',
    statusLevel: 'Watch', // Clear | Watch | Alert | Severe
    statusColor: 'text-amber-600 bg-amber-50 border-amber-200',
    nightTemp: '-2°C',
    advisory: 'DEMO DATA — Extreme night drop; carry heavy down jackets and thermal inners.',
    lastUpdated: '10 mins ago (Simulated)'
  },
  {
    id: 'badrinath-weather',
    location: 'Badrinath Valley',
    altitude: '3,300 m',
    temp: '8°C',
    condition: 'Sunny & Crisp Air',
    rainRisk: '10%',
    wind: '9 km/h N',
    visibility: '10 km',
    roadStatus: 'NH-58 Open (BRO Regular Patrol)',
    statusLevel: 'Clear',
    statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    nightTemp: '1°C',
    advisory: 'DEMO DATA — Clear visibility for daytime travel between Joshimath and Mana.',
    lastUpdated: '15 mins ago (Simulated)'
  },
  {
    id: 'gangotri-weather',
    location: 'Gangotri Dham',
    altitude: '3,100 m',
    temp: '9°C',
    condition: 'Mild Breeze & Clear Skies',
    rainRisk: '15%',
    wind: '11 km/h NE',
    visibility: '10 km',
    roadStatus: 'NH-108 Harshil route smooth',
    statusLevel: 'Clear',
    statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    nightTemp: '3°C',
    advisory: 'DEMO DATA — Favorable road conditions across Uttarkashi-Harshil sector.',
    lastUpdated: '20 mins ago (Simulated)'
  },
  {
    id: 'yamunotri-weather',
    location: 'Yamunotri (Janki Chatti)',
    altitude: '3,293 m',
    temp: '7°C',
    condition: 'Scattered Clouds',
    rainRisk: '35%',
    wind: '16 km/h W',
    visibility: '6 km',
    roadStatus: 'Trek pathway slippery near Divya Shila',
    statusLevel: 'Watch',
    statusColor: 'text-amber-600 bg-amber-50 border-amber-200',
    nightTemp: '2°C',
    advisory: 'DEMO DATA — Afternoon light drizzle forecast; carry non-slip trekking boots & rain ponchos.',
    lastUpdated: '12 mins ago (Simulated)'
  },
  {
    id: 'haridwar-weather',
    location: 'Haridwar / Rishikesh Gateway',
    altitude: '314 m',
    temp: '26°C',
    condition: 'Pleasant & Warm',
    rainRisk: '5%',
    wind: '6 km/h S',
    visibility: '12 km',
    roadStatus: 'All National Highways Clear',
    statusLevel: 'Clear',
    statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    nightTemp: '18°C',
    advisory: 'DEMO DATA — Ideal conditions for starting outbound journey.',
    lastUpdated: '5 mins ago (Simulated)'
  }
];

export const altitudeSafetyGuide = [
  {
    title: 'Acclimatization Rules',
    text: 'Do not gain more than 1,000 meters elevation in a single day above 2,500m. Take rest nights at Barkot, Guptkashi, or Joshimath before climbing to shrines.'
  },
  {
    title: 'Hydration & Nutrition',
    text: 'Drink at least 3-4 litres of warm water/electrolytes daily. High altitudes dehydrate rapidly. Avoid heavy oily meals right before trekking.'
  },
  {
    title: 'Symptoms of AMS (Mountain Sickness)',
    text: 'Headache, nausea, dizziness, insomnia, or loss of breath. If symptoms worsen, descend immediately to base camp (e.g. Sonprayag / Janki Chatti).'
  },
  {
    title: 'Medical Checks for Char Dham',
    text: 'Mandatory health screening at Sonprayag & Janki Chatti for pilgrims above 50 years or with history of hypertension / cardiac conditions.'
  }
];
