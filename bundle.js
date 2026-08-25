/**
 * SAFARNAMA — Journey That Heals
 * Complete Standalone Client Bundle (Works seamlessly offline, via file://, http://, and web)
 */
(function() {
  'use strict';

  ﻿/**
 * SAFARNAMA - Comprehensive Char Dham & Sacred Shrines Data
 */

const charDhamShrines = [
  {
    id: 'yamunotri',
    name: 'Yamunotri',
    hindiName: 'यमुनोत्री',
    deity: 'Goddess Yamuna',
    altitude: '3,293 m (10,804 ft)',
    district: 'Uttarkashi',
    state: 'Uttarakhand',
    significance: 'Origin of Sacred River Yamuna, 1st stop of Char Dham',
    baseCamp: 'Janki Chatti',
    trekDistance: '6 km (one way)',
    roadAccess: 'Road till Janki Chatti, then 6 km trek / pony / palki',
    difficulty: 'Moderate to Steep climb',
    bestTime: 'May to June, Sept to Oct',
    openingDate: 'Akshaya Tritiya (May)',
    closingDate: 'Bhai Dooj (Nov)',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    timings: {
      morningOpening: '06:00 AM',
      morningAarti: '06:30 AM (Mangal Aarti)',
      darshanMorning: '07:00 AM - 12:30 PM',
      afternoonBreak: '12:30 PM - 02:00 PM (Temple Closed for Bhog)',
      darshanEvening: '02:00 PM - 07:00 PM',
      eveningAarti: '06:30 PM (Sandhya Aarti)',
      closing: '08:00 PM'
    },
    specialFeatures: [
      'Surya Kund: Thermal hot water spring where rice is cooked in muslin cloth as prasad',
      'Divya Shila: Sacred rock pillar worshipped before entering the temple',
      'Yamuna Bai Ashram: Free resting facility for pilgrims'
    ],
    internalTransport: [
      { mode: 'Trek', time: '3 - 4 hrs', cost: 'Free', difficulty: 'High Physical Effort' },
      { mode: 'Pony / Mule', time: '2 hrs', cost: '₹1,500 - ₹2,200', difficulty: 'Low Effort' },
      { mode: 'Palki (Doli)', time: '2.5 hrs', cost: '₹4,500 - ₹7,000', difficulty: 'Elderly Friendly' },
      { mode: 'Kandi (Carrier)', time: '3 hrs', cost: '₹2,000 - ₹3,000', difficulty: 'For Kids/Luggage' }
    ],
    nearbyAttractions: ['Saptrishi Kund', 'Kharsali (Winter seat of Yamuna)', 'Barkot Viewpoint'],
    safetyTips: 'Steep inclines; carry trekking pole, raincoat, and thermal layers. Stay hydrated at high altitude.'
  },
  {
    id: 'gangotri',
    name: 'Gangotri',
    hindiName: 'गंगोत्री',
    deity: 'Goddess Ganga',
    altitude: '3,100 m (10,200 ft)',
    district: 'Uttarkashi',
    state: 'Uttarakhand',
    significance: 'Spiritual source of River Ganga, seat of Sage Bhagirath',
    baseCamp: 'Gangotri Temple Town',
    trekDistance: '0 km (Direct motorable road to temple gate)',
    roadAccess: 'Fully motorable via NH-108 from Uttarkashi / Harshil',
    difficulty: 'Easy (Road accessible with short walkway)',
    bestTime: 'May to June, Sept to Nov',
    openingDate: 'Akshaya Tritiya (May)',
    closingDate: 'Diwali (Nov)',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    timings: {
      morningOpening: '06:15 AM',
      morningAarti: '06:45 AM (Mangal Aarti)',
      darshanMorning: '07:00 AM - 01:30 PM',
      afternoonBreak: '01:30 PM - 03:00 PM (Temple Closed for Bhog)',
      darshanEvening: '03:00 PM - 07:30 PM',
      eveningAarti: '07:00 PM (Ganga Sandhya Aarti on ghats)',
      closing: '08:30 PM'
    },
    specialFeatures: [
      'Bhagirath Shila: Holy slab where King Bhagirath meditated to bring Ganga to Earth',
      'Submerged Shivling: Natural rock lingam visible during winter low water level',
      'Gaumukh Glacier Trek: 18 km trek base camp for true physical river origin',
      'Harshil Valley: Apple orchards and scenic valley halt on route'
    ],
    internalTransport: [
      { mode: 'Private Cab / Taxi', time: 'Direct road access', cost: '₹2,500 - ₹4,000 from Uttarkashi', difficulty: 'Very Easy' },
      { mode: 'State Bus (GMOU/UTC)', time: 'Direct road access', cost: '₹180 - ₹300', difficulty: 'Budget Friendly' }
    ],
    nearbyAttractions: ['Gaumukh Glacier', 'Tapovan', 'Pandava Gufa', 'Bhagirathi Peaks Viewpoint', 'Harshil Village'],
    safetyTips: 'Rapid temperature drops post sunset. Keep warm woollens accessible even in June.'
  },
  {
    id: 'kedarnath',
    name: 'Kedarnath',
    hindiName: 'केदारनाथ',
    deity: 'Lord Shiva (Jyotirlinga)',
    altitude: '3,583 m (11,755 ft)',
    district: 'Rudraprayag',
    state: 'Uttarakhand',
    significance: 'Most revered Jyotirlinga, highest of 12 Jyotirlingas, seat of Lord Kedar',
    baseCamp: 'Gaurikund / Sonprayag',
    trekDistance: '16 - 18 km (one way) from Gaurikund',
    roadAccess: 'Road till Sonprayag/Gaurikund, then 16 km mountain trek or helicopter',
    difficulty: 'High / Strenuous trek with severe high altitude',
    bestTime: 'May to June, Sept to Oct',
    openingDate: 'Mahashivratri declared (Early May)',
    closingDate: 'Bhai Dooj (Nov)',
    image: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    timings: {
      morningOpening: '04:00 AM (Mahabhishek & VIP)',
      morningAarti: '06:00 AM (Mangal Aarti)',
      darshanMorning: '06:30 AM - 03:00 PM',
      afternoonBreak: '03:00 PM - 05:00 PM (Sanctum closed for Shringar)',
      darshanEvening: '05:00 PM - 07:00 PM',
      eveningAarti: '06:30 PM (Shiva Sandhya Aarti)',
      closing: '08:30 PM'
    },
    specialFeatures: [
      'Eternal Jyotirlinga: Triangular stone swayambhu lingam',
      'Bhairavnath Temple: Guardian deity situated 1 km above Kedarnath temple',
      'Shankaracharya Samadhi: Sacred memorial behind the main shrine',
      'Magnificent backdrop: Mount Kedar Dome (6,831 m) and Kedarnath Peak'
    ],
    internalTransport: [
      { mode: 'Helicopter (UCADA)', time: '8 mins flight from Phata/Guptkashi/Sersi', cost: '₹5,500 - ₹9,500 return', difficulty: 'Fastest & Senior Friendly' },
      { mode: 'Trek', time: '6 - 8 hrs', cost: 'Free', difficulty: 'Strenuous / High Altitude' },
      { mode: 'Pony / Horse', time: '4 - 5 hrs', cost: '₹2,500 - ₹3,500', difficulty: 'Moderate' },
      { mode: 'Palki (Doli)', time: '5 - 6 hrs', cost: '₹8,000 - ₹12,000', difficulty: 'Elderly Friendly' },
      { mode: 'Pitthu (Backpack carrier)', time: '6 hrs', cost: '₹2,500 - ₹3,500', difficulty: 'For Kids/Luggage' }
    ],
    nearbyAttractions: ['Bhairavnath Temple', 'Gandhi Sarovar (Chorabari Tal)', 'Vasuki Tal', 'Gauri Kund Hot Spring'],
    safetyTips: 'Extreme cold (drops to -2°C at night even in summer). Oxygen levels low (AMS risk). Stop overnight if walking.'
  },
  {
    id: 'badrinath',
    name: 'Badrinath',
    hindiName: 'बद्रीनाथ',
    deity: 'Lord Vishnu (Badri Vishal)',
    altitude: '3,300 m (10,827 ft)',
    district: 'Chamoli',
    state: 'Uttarakhand',
    significance: 'Part of both Bada Char Dham & Chota Char Dham, seat of Lord Vishnu',
    baseCamp: 'Badrinath Town / Joshimath',
    trekDistance: '0 km (Direct motorable road to temple entrance)',
    roadAccess: 'Fully motorable via NH-58 from Joshimath / Rishikesh',
    difficulty: 'Easy (Road accessible)',
    bestTime: 'May to June, Sept to Nov',
    openingDate: 'Early May (Akshaya Tritiya window)',
    closingDate: 'Mid November (Kartik Purnima)',
    image: 'https://images.unsplash.com/photo-1609137144827-c1d0f5e3be5c?auto=format&fit=crop&w=1200&q=80',
    timings: {
      morningOpening: '04:30 AM (Maha Abhishek Puja)',
      morningAarti: '06:30 AM (Mangal Aarti)',
      darshanMorning: '07:00 AM - 01:00 PM',
      afternoonBreak: '01:00 PM - 04:00 PM (Temple Closed for Bhog & Shringar)',
      darshanEvening: '04:00 PM - 08:30 PM',
      eveningAarti: '06:45 PM (Geet Govind & Shayan Aarti)',
      closing: '09:00 PM'
    },
    specialFeatures: [
      'Tapt Kund: Natural sulfur thermal bath where devotees take holy dip before darshan',
      'Mana Village: The official Last Indian Village on Indo-Tibetan border (3 km away)',
      'Brahma Kapal: Sacred river ghat for Pind Daan rituals for ancestors',
      'Nar & Narayan Mountain Ranges flanking the Alaknanda river valley'
    ],
    internalTransport: [
      { mode: 'Private Cab / Taxi', time: 'Direct road access', cost: '₹3,000 - ₹5,000 from Joshimath', difficulty: 'Easy' },
      { mode: 'State Bus (UTC/GMOU)', time: 'Regular mountain bus', cost: '₹220 - ₹350', difficulty: 'Economical' }
    ],
    nearbyAttractions: ['Mana Village', 'Vyas Gufa (Where Mahabharata was composed)', 'Bhim Pul', 'Vasudhara Falls (5 km trek)', 'Charanpaduka'],
    safetyTips: 'Landslide prone stretch near Joshimath & Govindghat. Check morning SDRF road clearances.'
  }
];

const sacredCategories = [
  {
    id: 'char-dham',
    title: 'Char Dham',
    hindi: 'चार धाम',
    count: '4 Sacred Dhams',
    description: 'The supreme Himalayan pilgrimage of Yamunotri, Gangotri, Kedarnath, and Badrinath.',
    icon: '🏔️',
    image: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=800&q=80',
    color: 'from-amber-600 to-orange-700'
  },
  {
    id: 'jyotirlinga',
    title: '12 Jyotirlingas',
    hindi: 'द्वादश ज्योतिर्लिंग',
    count: '12 Holy Shrines',
    description: 'Radiant manifestations of Lord Shiva spanning across the sacred geography of India.',
    icon: '🔱',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    color: 'from-blue-700 to-indigo-900'
  },
  {
    id: 'shakti-peetha',
    title: '51 Shakti Peethas',
    hindi: 'शक्ति पीठ',
    count: '51 Divine Seats',
    description: 'Sacred energy centers consecrated where divine parts of Goddess Sati fell across Bharatvarsha.',
    icon: '🌺',
    image: 'https://images.unsplash.com/photo-1600100397608-f010e421a998?auto=format&fit=crop&w=800&q=80',
    color: 'from-rose-600 to-red-800'
  },
  {
    id: 'famous-temples',
    title: 'Famous Temples',
    hindi: 'प्रसिद्ध मंदिर',
    count: '100+ Heritage Shrines',
    description: 'Masterpieces of Vedic architecture from Tirupati Balaji to Jagannath Puri and Meenakshi.',
    icon: '🛕',
    image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
    color: 'from-emerald-700 to-teal-900'
  },
  {
    id: 'pilgrimage-cities',
    title: 'Pilgrimage Cities',
    hindi: 'तीर्थ नगरियां',
    count: 'Varanasi, Haridwar & more',
    description: 'Ancient living sacred cities on the banks of Ganga, Yamuna, Godavari and Kshipra.',
    icon: '🪔',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
    color: 'from-amber-700 to-yellow-800'
  },
  {
    id: 'panch-prayag',
    title: 'Panch Prayag',
    hindi: 'पंच प्रयाग',
    count: '5 River Confluences',
    description: 'Vishnuprayag, Nandaprayag, Karnaprayag, Rudraprayag, and Devprayag along holy Alaknanda.',
    icon: '🌊',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    color: 'from-cyan-700 to-blue-800'
  }
];

const popularPilgrimages = [
  {
    id: 'kedarnath',
    name: 'Kedarnath Jyotirlinga',
    location: 'Rudraprayag, Uttarakhand',
    category: 'Char Dham / Jyotirlinga',
    altitude: '3,583 m',
    shortDesc: 'Ancient stone temple situated in the Mandakini valley beneath majestic snow-clad Himalayan peaks.',
    image: './assets/temples/kedarnath.svg',
    tags: ['Jyotirlinga', 'Char Dham', 'High Trek']
  },
  {
    id: 'badrinath',
    name: 'Badrinath Temple',
    location: 'Chamoli, Uttarakhand',
    category: 'Char Dham / Maha Vishnu',
    altitude: '3,300 m',
    shortDesc: 'Colorful Himalayan shrine of Badri Vishal on the banks of Alaknanda between Nar and Narayan peaks.',
    image: './assets/temples/badrinath.svg',
    tags: ['Char Dham', 'Vishnu Peeth', 'Mana Village']
  },
  {
    id: 'somnath',
    name: 'Somnath Jyotirlinga',
    location: 'Prabhas Patan, Gujarat',
    category: 'First Jyotirlinga',
    altitude: 'Sea Level',
    shortDesc: 'The eternal shrine on the Arabian Sea shore, rebuilt seven times and embodying eternal spiritual resilience.',
    image: './assets/temples/somnath.svg',
    tags: ['1st Jyotirlinga', 'Sea View', 'Light & Sound Show']
  },
  {
    id: 'tirupati',
    name: 'Tirupati Balaji (Venkateswara)',
    location: 'Tirumala Hills, Andhra Pradesh',
    category: 'Famous Temple',
    altitude: '853 m',
    shortDesc: 'The world-famous temple of Lord Venkateswara on seven sacred hills of Tirumala.',
    image: './assets/temples/tirupati.svg',
    tags: ['Kalyug Vaikunth', 'Laddu Prasadam', 'Hill Shrine']
  },
  {
    id: 'jagannath-puri',
    name: 'Jagannath Temple Puri',
    location: 'Puri, Odisha',
    category: 'Bada Char Dham',
    altitude: 'Sea Level',
    shortDesc: 'Sacred seat of Lord Jagannath, Balabhadra and Subhadra famous for the annual Rath Yatra and Mahaprasad.',
    image: './assets/temples/jagannath-puri.svg',
    tags: ['Bada Char Dham', 'Mahaprasad', 'Rath Yatra']
  },
  {
    id: 'rameswaram',
    name: 'Ramanathaswamy Temple',
    location: 'Rameswaram Island, Tamil Nadu',
    category: 'Bada Char Dham / Jyotirlinga',
    altitude: 'Sea Level',
    shortDesc: 'Magnificent Dravidian temple with 1,212 pillars and 22 sacred teerthams consecrated by Lord Rama.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    tags: ['22 Theerthams', 'Longest Corridor', 'Jyotirlinga']
  },
  {
    id: 'dwarka',
    name: 'Dwarkadhish Temple',
    location: 'Dwarka, Gujarat',
    category: 'Bada Char Dham / Moksha Puri',
    altitude: 'Sea Level',
    shortDesc: 'The majestic 5-story Jagat Mandir dedicated to Lord Krishna in his ancient golden capital.',
    image: './assets/temples/dwarka.svg',
    tags: ['Bada Char Dham', 'Dwarkadhish', '52-Gaj Dhwaja']
  },
  {
    id: 'mahakaleshwar',
    name: 'Mahakaleshwar Jyotirlinga',
    location: 'Ujjain, Madhya Pradesh',
    category: 'Dakshinmukhi Jyotirlinga',
    altitude: '492 m',
    shortDesc: 'The south-facing Jyotirlinga of Kaal (Time & Death) world-famous for its dawn Bhasma Aarti.',
    image: './assets/temples/mahakaleshwar.svg',
    tags: ['Bhasma Aarti', 'Kshipra River', 'Mahakal Corridor']
  }
];

  ﻿/**
 * SAFARNAMA - Comprehensive Searchable & Filterable Temple Directory Data
 */

const templesDirectory = [
  {
    id: 'kedarnath-temple',
    name: 'Kedarnath Temple',
    hindiName: 'श्री केदारनाथ मंदिर',
    category: 'Char Dham',
    religion: 'Hindu',
    tradition: 'Shaivism (12 Jyotirlingas)',
    city: 'Kedarnath',
    district: 'Rudraprayag',
    state: 'Uttarakhand',
    altitude: '3,583 m',
    image: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    description: 'Ancient grey stone temple situated in the high Garhwal Himalayas near Mandakini river. Established by Pandavas and revived by Adi Shankaracharya.',
    timings: '04:00 AM - 03:00 PM & 05:00 PM - 08:30 PM',
    aartiTimings: 'Maha Aarti: 06:00 AM | Sandhya Aarti: 06:30 PM',
    bestTime: 'May to June & Sept to Oct',
    dressCode: 'Modest warm clothing. Shoes prohibited in inner courtyard. Woollens compulsory.',
    photography: 'Strictly prohibited inside the sanctum sanctorum.',
    entryFee: 'Free General Darshan | Special Pujas booked via BKTC portal',
    accessibility: 'Helicopter service from Phata/Sersi/Guptkashi, Palki & Ponies from Gaurikund',
    officialSource: 'Shri Badrinath-Kedarnath Temple Committee (badrinath-kedarnath.gov.in)',
    verifiedDate: '2026 Season Schedule',
    tags: ['Jyotirlinga', 'Char Dham', 'Lord Shiva', 'Himalayas']
  },
  {
    id: 'badrinath-temple',
    name: 'Badrinath Temple (Badri Vishal)',
    hindiName: 'श्री बद्रीनाथ मंदिर',
    category: 'Char Dham',
    religion: 'Hindu',
    tradition: 'Vaishnavism (108 Divya Desams)',
    city: 'Badrinath',
    district: 'Chamoli',
    state: 'Uttarakhand',
    altitude: '3,300 m',
    image: 'https://images.unsplash.com/photo-1609137144827-c1d0f5e3be5c?auto=format&fit=crop&w=1200&q=80',
    description: 'Vibrant Himalayan shrine of Lord Badri Narayan seated in Padmasana posture, surrounded by Nar and Narayan mountain ranges.',
    timings: '04:30 AM - 01:00 PM & 04:00 PM - 09:00 PM',
    aartiTimings: 'Maha Abhishek: 04:30 AM | Shayan Aarti: 08:30 PM',
    bestTime: 'May to November',
    dressCode: 'Modest Indian/Western attire. Remove shoes at entrance. Heavy warm clothes recommended.',
    photography: 'Prohibited inside inner sanctum.',
    entryFee: 'Free entry | Special Abhishek tickets available',
    accessibility: 'Direct motorable road (NH-58) via Joshimath. Accessible for all age groups.',
    officialSource: 'BKTC Official Portal',
    verifiedDate: '2026 Season Schedule',
    tags: ['Char Dham', 'Lord Vishnu', 'Divya Desam', 'Bada Char Dham']
  },
  {
    id: 'gangotri-temple',
    name: 'Gangotri Temple',
    hindiName: 'श्री गंगोत्री मंदिर',
    category: 'Char Dham',
    religion: 'Hindu',
    tradition: 'Shaktism / Devi',
    city: 'Gangotri',
    district: 'Uttarkashi',
    state: 'Uttarakhand',
    altitude: '3,100 m',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    description: 'White granite temple dedicated to Goddess Ganga built by Gorkha General Amar Singh Thapa in the 18th century on the banks of Bhagirathi.',
    timings: '06:15 AM - 01:30 PM & 03:00 PM - 08:30 PM',
    aartiTimings: 'Mangal Aarti: 06:45 AM | Ganga Aarti: 07:00 PM',
    bestTime: 'May to October',
    dressCode: 'Decent attire; warm clothes required even in summer evenings.',
    photography: 'Allowed in courtyard; prohibited inside sanctum.',
    entryFee: 'Free',
    accessibility: 'Direct road access with minimal walking (200m from car parking).',
    officialSource: 'Gangotri Temple Trust & Uttarakhand Tourism',
    verifiedDate: '2026 Season Schedule',
    tags: ['Char Dham', 'Goddess Ganga', 'River Origin']
  },
  {
    id: 'yamunotri-temple',
    name: 'Yamunotri Temple',
    hindiName: 'श्री यमुनोत्री मंदिर',
    category: 'Char Dham',
    religion: 'Hindu',
    tradition: 'Shaktism / Devi',
    city: 'Yamunotri',
    district: 'Uttarkashi',
    state: 'Uttarakhand',
    altitude: '3,293 m',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    description: 'Sacred black marble shrine of Goddess Yamuna perched beside thermal sulfur springs at Surya Kund.',
    timings: '06:00 AM - 12:30 PM & 02:00 PM - 08:00 PM',
    aartiTimings: 'Mangal Aarti: 06:30 AM | Sandhya Aarti: 06:30 PM',
    bestTime: 'May to October',
    dressCode: 'Comfortable trekking attire and modest temple wear.',
    photography: 'Allowed outside; restricted inside sanctum.',
    entryFee: 'Free',
    accessibility: '6 km uphill trek from Janki Chatti. Ponies & Palki readily available.',
    officialSource: 'Yamunotri Mandir Samiti',
    verifiedDate: '2026 Season Schedule',
    tags: ['Char Dham', 'Goddess Yamuna', 'Thermal Springs']
  },
  {
    id: 'kashi-vishwanath',
    name: 'Kashi Vishwanath Temple',
    hindiName: 'श्री काशी विश्वनाथ मंदिर',
    category: 'Jyotirlinga',
    religion: 'Hindu',
    tradition: 'Shaivism (12 Jyotirlingas)',
    city: 'Varanasi',
    district: 'Varanasi',
    state: 'Uttar Pradesh',
    altitude: '80 m',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    description: 'One of the holiest Hindu temples located in ancient Varanasi on the western bank of Ganga, featuring the newly inaugurated Vishwanath Corridor.',
    timings: '03:00 AM - 11:00 PM',
    aartiTimings: 'Mangala Aarti: 03:00 AM | Bhog: 11:15 AM | Sandhya: 07:00 PM | Shayan: 10:30 PM',
    bestTime: 'October to March',
    dressCode: 'Dhoti/Kurta for males, Saree/Salwar for females for VIP Sparsh Darshan; casual modest attire for regular queue.',
    photography: 'Mobile phones & electronic items prohibited inside corridor lockers.',
    entryFee: 'Free entry | Sugam Darshan tickets ₹300',
    accessibility: 'Direct access via Vishwanath Dham corridor from Manikarnika/Lalita Ghats and Godowlia.',
    officialSource: 'Shri Kashi Vishwanath Special Area Development Board (shrikashivishwanath.org)',
    verifiedDate: '2026 Verified',
    tags: ['Jyotirlinga', 'Varanasi', 'Lord Shiva', 'Corridor']
  },
  {
    id: 'somnath-temple',
    name: 'Shree Somnath Jyotirlinga',
    hindiName: 'श्री सोमनाथ ज्योतिर्लिंग',
    category: 'Jyotirlinga',
    religion: 'Hindu',
    tradition: 'Shaivism (First Jyotirlinga)',
    city: 'Prabhas Patan / Veraval',
    district: 'Gir Somnath',
    state: 'Gujarat',
    altitude: '10 m',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    description: 'First among the twelve Jyotirlingas, standing resplendent on the shores of the Arabian Sea in intricate Chalukya temple architecture.',
    timings: '06:00 AM - 10:00 PM',
    aartiTimings: '07:00 AM | 12:00 PM | 07:00 PM (Sound & Light Show: 08:00 PM)',
    bestTime: 'October to March',
    dressCode: 'Modest traditional Indian clothing. Strict dress code enforcement.',
    photography: 'Strictly prohibited. High security check at entry.',
    entryFee: 'Free General Entry | VIP Darshan ₹200',
    accessibility: 'Fully wheelchair accessible ramps and battery carts available for seniors.',
    officialSource: 'Shree Somnath Trust (somnath.org)',
    verifiedDate: '2026 Verified',
    tags: ['Jyotirlinga', 'Gujarat', 'Arabian Sea', 'Lord Shiva']
  },
  {
    id: 'mahakaleshwar-temple',
    name: 'Mahakaleshwar Temple',
    hindiName: 'श्री महाकालेश्वर ज्योतिर्लिंग',
    category: 'Jyotirlinga',
    religion: 'Hindu',
    tradition: 'Shaivism (Dakshinmukhi)',
    city: 'Ujjain',
    district: 'Ujjain',
    state: 'Madhya Pradesh',
    altitude: '492 m',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    description: 'Famous for its world-renowned dawn Bhasma Aarti and the sprawling Mahakal Lok Corridor along Rudrasagar lake.',
    timings: '04:00 AM - 11:00 PM',
    aartiTimings: 'Bhasma Aarti: 04:00 AM | Dhadhi Aarti: 07:00 AM | Sandhya: 07:00 PM | Shayan: 10:30 PM',
    bestTime: 'September to March',
    dressCode: 'Unstitched traditional Dhoti-Sola for males and Saree for females compulsory for Garbhagriha / Bhasma Aarti.',
    photography: 'Prohibited inside sanctum.',
    entryFee: 'Free General queue | Bhasma Aarti booking online',
    accessibility: 'Electric golf carts available inside the 900-meter Mahakal Lok corridor.',
    officialSource: 'Shri Mahakaleshwar Temple Management Committee (shrimahakaleshwar.com)',
    verifiedDate: '2026 Verified',
    tags: ['Jyotirlinga', 'Bhasma Aarti', 'Ujjain', 'Mahakal Lok']
  },
  {
    id: 'tirupati-balaji',
    name: 'Tirupati Sri Venkateswara Temple',
    hindiName: 'तिरुपति श्री वेंकटेश्वर स्वामी',
    category: 'Famous Temple',
    religion: 'Hindu',
    tradition: 'Vaishnavism',
    city: 'Tirumala / Tirupati',
    district: 'Tirupati',
    state: 'Andhra Pradesh',
    altitude: '853 m',
    image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
    description: 'The richest and most visited temple in the world located atop the sacred Seshachalam hills in Tirumala.',
    timings: '03:00 AM - 11:30 PM (Varies by festival & Seva)',
    aartiTimings: 'Suprabhatam: 03:00 AM | Tomala Seva: 03:30 AM | Ekanta Seva: 11:00 PM',
    bestTime: 'September to February',
    dressCode: 'Strict: Dhoti/Pyjama with Kurta or Angavastram for men; Saree/Half-Saree/Churidar with Dupatta for women.',
    photography: 'Strictly prohibited on Tirumala Hill sanctum premises.',
    entryFee: 'Free Sarva Darshan | ₹300 Special Entry Darshan booked via TTD online',
    accessibility: 'Battery cars, free bus transit, lifts, and dedicated senior citizen quota queues.',
    officialSource: 'Tirumala Tirupati Devasthanams (ttdevasthanams.ap.gov.in)',
    verifiedDate: '2026 Verified',
    tags: ['Lord Venkateswara', 'Balaji', 'Tirumala', 'South India']
  },
  {
    id: 'jagannath-temple-puri',
    name: 'Shree Jagannath Temple',
    hindiName: 'श्री जगन्नाथ मंदिर पुरी',
    category: 'Famous Temple',
    religion: 'Hindu',
    tradition: 'Vaishnavism (Bada Char Dham)',
    city: 'Puri',
    district: 'Puri',
    state: 'Odisha',
    altitude: 'Sea Level',
    image: 'https://images.unsplash.com/photo-1600100397608-f010e421a998?auto=format&fit=crop&w=1200&q=80',
    description: 'Magnificent 12th-century Kalinga architecture temple dedicated to Lord Jagannath, Balabhadra and Devi Subhadra.',
    timings: '05:00 AM - 11:00 PM',
    aartiTimings: 'Mangala Alati: 05:00 AM | Sandhya Dhupa: 07:00 PM | Badasinghara: 10:30 PM',
    bestTime: 'October to March (Rath Yatra in June/July)',
    dressCode: 'Decent traditional Indian clothing. Leather items (belts, wallets) strictly prohibited.',
    photography: 'Strictly prohibited inside entire temple compound.',
    entryFee: 'Free entry for all Hindus | Mahaprasad at Ananda Bazar',
    accessibility: 'Wheelchair access at North Gate (Hasti Dwara).',
    officialSource: 'Shree Jagannath Temple Administration (shreejagannatha.in)',
    verifiedDate: '2026 Verified',
    tags: ['Bada Char Dham', 'Lord Jagannath', 'Rath Yatra', 'Odisha']
  },
  {
    id: 'meenakshi-amman',
    name: 'Meenakshi Sundareswarar Temple',
    hindiName: 'मीनाक्षी अम्मन मंदिर',
    category: 'Famous Temple',
    religion: 'Hindu',
    tradition: 'Shaivism / Shaktism',
    city: 'Madurai',
    district: 'Madurai',
    state: 'Tamil Nadu',
    altitude: '101 m',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    description: 'Historic Dravidian marvel in the heart of Madurai with 14 soaring gopurams and the celebrated Thousand Pillar Hall.',
    timings: '05:00 AM - 12:30 PM & 04:00 PM - 10:00 PM',
    aartiTimings: 'Morning Puja: 05:00 AM | Palliyarai Pooja: 09:30 PM',
    bestTime: 'October to March',
    dressCode: 'Strict: Dhotis, Sarees, Salwars. Western jeans, shorts, sleeveless tops banned.',
    photography: 'Prohibited inside sanctum; allowed in designated museum hall.',
    entryFee: 'Free General | ₹100 Special Darshan',
    accessibility: 'Wheelchair assistance available at East and South gopuram entrances.',
    officialSource: 'Madurai Meenakshi Sundareswarar Temple Board',
    verifiedDate: '2026 Verified',
    tags: ['Goddess Meenakshi', 'Madurai', 'Dravidian Architecture', 'Tamil Nadu']
  },
  {
    id: 'kamakhya-temple',
    name: 'Maa Kamakhya Devalaya',
    hindiName: 'माँ कामाख्या देवी मंदिर',
    category: 'Shakti Peeth',
    religion: 'Hindu',
    tradition: 'Shaktism (Prime Shakti Peeth)',
    city: 'Guwahati',
    district: 'Kamrup Metro',
    state: 'Assam',
    altitude: '170 m (Nilachal Hill)',
    image: 'https://images.unsplash.com/photo-1600100397608-f010e421a998?auto=format&fit=crop&w=1200&q=80',
    description: 'The foremost Tantric shrine and core Shakti Peeth located atop Nilachal Hill, celebrating divine feminine creative energy.',
    timings: '05:30 AM - 01:00 PM & 02:30 PM - 05:30 PM',
    aartiTimings: 'Morning Aarti: 06:00 AM | Sandhya Aarti: 06:00 PM',
    bestTime: 'September to March (Ambubachi Mela in June)',
    dressCode: 'Traditional Indian clothing. Clean, modest wear.',
    photography: 'Restricted in inner cave sanctum.',
    entryFee: 'Free General Darshan queue | VIP passes available',
    accessibility: 'Road accessible till hilltop with stairs leading to cave sanctum.',
    officialSource: 'Maa Kamakhya Devalaya Board',
    verifiedDate: '2026 Verified',
    tags: ['Shakti Peeth', 'Guwahati', 'Devi Kamakhya', 'Assam']
  },
  {
    id: 'ram-mandir-ayodhya',
    name: 'Shri Ram Janmabhoomi Mandir',
    hindiName: 'श्री राम जन्मभूमि मंदिर',
    category: 'Famous Temple',
    religion: 'Hindu',
    tradition: 'Vaishnavism',
    city: 'Ayodhya',
    district: 'Ayodhya',
    state: 'Uttar Pradesh',
    altitude: '102 m',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    description: 'Grand Nagara-style pink sandstone temple celebrating the birthplace of Lord Shri Ram on the banks of holy Sarayu river.',
    timings: '06:30 AM - 12:00 PM & 02:00 PM - 10:00 PM',
    aartiTimings: 'Mangala Aarti: 04:30 AM | Shringar: 06:30 AM | Sandhya: 07:30 PM | Shayan: 10:00 PM',
    bestTime: 'October to March',
    dressCode: 'Modest traditional Indian clothing.',
    photography: 'Strict security; electronic devices must be deposited at lockers.',
    entryFee: 'Free Entry | Online Aarti passes via Trust portal',
    accessibility: 'Wheelchair ramps, golf carts, and luggage deposit facilities at Sugriva Kila.',
    officialSource: 'Shri Ram Janmbhoomi Teerth Kshetra (srjbtkshetra.org)',
    verifiedDate: '2026 Verified',
    tags: ['Lord Ram', 'Ayodhya', 'Nagara Architecture', 'Sarayu']
  },
  {
    id: 'golden-temple-amritsar',
    name: 'Harmandir Sahib (Golden Temple)',
    hindiName: 'श्री हरिमंदिर साहिब (स्वर्ण मंदिर)',
    category: 'Famous Temple',
    religion: 'Sikh',
    tradition: 'Sikhism',
    city: 'Amritsar',
    district: 'Amritsar',
    state: 'Punjab',
    altitude: '234 m',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    description: 'The preeminent spiritual center of Sikhism with its gold-leaf gilded central sanctum resting peacefully in the Amrit Sarovar.',
    timings: 'Open 24 Hours | Prakash & Sukhasan Ceremonies daily',
    aartiTimings: 'Prakash Ceremony: 03:00 AM | Rehras Sahib: 06:30 PM | Sukhasan: 09:45 PM',
    bestTime: 'October to March',
    dressCode: 'Head must be covered (scarf/rumal provided free). Shoes & socks removed at footwash. Modest attire compulsory.',
    photography: 'Allowed on Parikrama; prohibited inside sanctum and causeway.',
    entryFee: 'Free for all | 24x7 Free Guru Ka Langar',
    accessibility: 'Fully wheelchair accessible with dedicated ramps and volunteer assistance.',
    officialSource: 'Shiromani Gurdwara Parbandhak Committee (SGPC)',
    verifiedDate: '2026 Verified',
    tags: ['Sikh Shrine', 'Amritsar', 'Langar', 'Amrit Sarovar']
  },
  {
    id: 'mahabodhi-temple',
    name: 'Mahabodhi Temple Complex',
    hindiName: 'महाबोधि मंदिर',
    category: 'Famous Temple',
    religion: 'Buddhist',
    tradition: 'Buddhism (UNESCO World Heritage)',
    city: 'Bodh Gaya',
    district: 'Gaya',
    state: 'Bihar',
    altitude: '113 m',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    description: 'UNESCO World Heritage monument marking the exact location where Siddhartha Gautama attained enlightenment under the Bodhi Tree.',
    timings: '05:00 AM - 09:00 PM',
    aartiTimings: 'Morning Chanting: 05:30 AM | Evening Meditation: 06:00 PM',
    bestTime: 'November to February',
    dressCode: 'Respectful attire covering shoulders and knees. Shoes removed at entrance.',
    photography: 'Camera ticket required; mobiles must be deposited.',
    entryFee: 'Free entry | Camera ticket ₹100',
    accessibility: 'Accessible ramps throughout the meditation park and garden.',
    officialSource: 'Bodhgaya Temple Management Committee (BTMC)',
    verifiedDate: '2026 Verified',
    tags: ['Buddhism', 'Bodhi Tree', 'UNESCO Heritage', 'Bodh Gaya']
  },
  {
    id: 'dilwara-temples',
    name: 'Dilwara Jain Temples',
    hindiName: 'देलवाड़ा जैन मंदिर',
    category: 'Famous Temple',
    religion: 'Jain',
    tradition: 'Jainism (Shvetambara)',
    city: 'Mount Abu',
    district: 'Sirohi',
    state: 'Rajasthan',
    altitude: '1,220 m',
    image: 'https://images.unsplash.com/photo-1609137144827-c1d0f5e3be5c?auto=format&fit=crop&w=1200&q=80',
    description: 'World-renowned 11th to 13th-century marble temples renowned for astonishingly intricate marble carvings and ceiling domes.',
    timings: '06:00 AM - 12:00 PM (Devotees) | 12:00 PM - 05:00 PM (Tourists)',
    aartiTimings: 'Morning Puja: 07:00 AM | Evening Aarti: 06:30 PM',
    bestTime: 'October to March',
    dressCode: 'Strict: Conservative clothes. Leather items (belts, wallets) strictly prohibited.',
    photography: 'Strictly prohibited inside entire temple premises.',
    entryFee: 'Free',
    accessibility: 'Stairs at entry; assistance available.',
    officialSource: 'Dilwara Temple Trust',
    verifiedDate: '2026 Verified',
    tags: ['Jainism', 'Mount Abu', 'Marble Carving', 'Rajasthan']
  }
];

  ﻿/**
 * SAFARNAMA - Emergency Helplines, Real-time Safety Guidelines & Weather Data
 */

const emergencyHelplines = [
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

const weatherWatchData = [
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

const altitudeSafetyGuide = [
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

  ﻿/**
 * SAFARNAMA - Smart Packing Checklist Data for Pilgrimages
 */

const packingCategories = [
  {
    id: 'essentials',
    name: 'Mandatory Documents & Essentials',
    icon: '📄',
    description: 'Government IDs, biometric tokens, and cash required for checkposts',
    items: [
      { id: 'p1', name: 'Government ID (Aadhaar / Voter ID / Passport) + 2 Photocopies', required: true, checked: false },
      { id: 'p2', name: 'Char Dham Biometric Yatra E-Pass / Registration Slip', required: true, checked: false },
      { id: 'p3', name: 'Helicopter / Special Darshan VIP Slips (if booked)', required: false, checked: false },
      { id: 'p4', name: 'Physical Cash (₹5,000 - ₹10,000 in small denominations; ATMs frequently offline above Guptkashi)', required: true, checked: false },
      { id: 'p5', name: 'Printed copy of Safarnama Offline Yatra Pack & Emergency Numbers', required: true, checked: false }
    ]
  },
  {
    id: 'clothing',
    name: 'Clothing & Thermal Layers',
    icon: '🧥',
    description: 'Layered clothing engineered for 0°C to 28°C mountain variations',
    items: [
      { id: 'p6', name: 'Thermal inner wear (Upper + Lower - Merino wool or fleece)', required: true, checked: false },
      { id: 'p7', name: 'Windproof & Waterproof Heavy Winter Jacket / Down Parka', required: true, checked: false },
      { id: 'p8', name: 'Heavy-duty Waterproof Rain Poncho / Raincoat (compulsory for Kedarnath/Yamunotri treks)', required: true, checked: false },
      { id: 'p9', name: 'Quick-dry Trekking Pants (2-3 pairs) & comfortable cotton shirts', required: true, checked: false },
      { id: 'p10', name: 'Woollen Beanie / Monkey Cap covering ears + Woollen Neck Gaiter', required: true, checked: false },
      { id: 'p11', name: 'Insulated Waterproof Gloves + 4 pairs of heavy woollen socks', required: true, checked: false },
      { id: 'p12', name: 'Traditional modest attire for temple entry (Dhoti/Kurta or Saree/Salwar)', required: false, checked: false }
    ]
  },
  {
    id: 'health',
    name: 'Health, Medicine & First-Aid',
    icon: '💊',
    description: 'High-altitude medical kit and personal prescriptions',
    items: [
      { id: 'p13', name: 'Personal chronic prescription medicines (15-day supply with doctor prescription)', required: true, checked: false },
      { id: 'p14', name: 'High-Altitude Sickness Meds (Diamox / Acetazolamide - as prescribed)', required: true, checked: false },
      { id: 'p15', name: 'Pain relief sprays (Volini/Moov) & Paracetamol / Combiflam', required: true, checked: false },
      { id: 'p16', name: 'Motion sickness tablets (Avomine / Ondansetron for winding mountain ghat roads)', required: true, checked: false },
      { id: 'p17', name: 'Glucose powder (Glucon-D), Electrolyte / ORS packets & Energy Bars', required: true, checked: false },
      { id: 'p18', name: 'Band-aids, Crepe bandage, Cotton, Antiseptic lotion (Dettol/Betadine)', required: true, checked: false },
      { id: 'p19', name: 'High-SPF Sunscreen (SPF 50+), UV Lip Balm & Cold Cream', required: true, checked: false },
      { id: 'p20', name: 'Portable Finger Pulse Oximeter (to monitor blood oxygen at 3,500m+)', required: false, checked: false }
    ]
  },
  {
    id: 'gear',
    name: 'Trek Gear, Footwear & Electronics',
    icon: '🥾',
    description: 'Durable gear for high terrain comfort and power backup',
    items: [
      { id: 'p21', name: 'Sturdy Ankle-Support Waterproof Trekking Boots (well broken-in)', required: true, checked: false },
      { id: 'p22', name: 'Lightweight Telescopic Trekking Poles with rubber tips (reduces 25% knee stress)', required: true, checked: false },
      { id: 'p23', name: 'Heavy-duty 20,000mAh Power Bank (batteries drain 2x faster in cold)', required: true, checked: false },
      { id: 'p24', name: 'Bright LED Headlamp / Torch with extra batteries', required: true, checked: false },
      { id: 'p25', name: 'Insulated Stainless Steel Thermos Flask (keeps warm water for 12 hours)', required: true, checked: false },
      { id: 'p26', name: 'BSNL / Jio 4G SIM card (BSNL has the widest coverage in remote Kedarnath/Badrinath pockets)', required: true, checked: false }
    ]
  }
];

  ﻿/**
 * SAFARNAMA - Events, Aarti Timings & Festival Calendar with Route Impact Analysis
 */

const sacredEventsCalendar = [
  {
    id: 'ev-kedar-aarti',
    temple: 'Kedarnath Temple',
    shrineId: 'kedarnath',
    title: 'Maha Sandhya Shiva Aarti',
    dateType: 'Daily',
    time: '06:30 PM - 07:30 PM',
    type: 'Daily Aarti',
    description: 'Devotees gather in the open temple courtyard as resonant conch shells and damru beats echo against Mount Kedar Dome.',
    routeImpact: 'High: Arrive at Kedarnath peak camp before 05:00 PM to secure courtyard standing room. Leaving Sonprayag past 10:00 AM risks missing this Aarti.',
    aiRecommendation: 'Schedule trek departure from Gaurikund strictly between 05:00 AM - 06:00 AM, or take morning helicopter slot before 11:00 AM.'
  },
  {
    id: 'ev-badri-geetgovind',
    temple: 'Badrinath Temple',
    shrineId: 'badrinath',
    title: 'Geet Govind & Shayan Aarti',
    dateType: 'Daily',
    time: '06:45 PM - 08:30 PM',
    type: 'Evening Ceremony',
    description: 'Recitation of Jayadeva’s Ashtapadis as Lord Badri Vishal is adorned with special sandalwood paste and floral shringar.',
    routeImpact: 'Moderate: Road entry gates at Pandukeshwar close around 07:00 PM for night vehicle restrictions.',
    aiRecommendation: 'Cross Joshimath checkpost by 03:00 PM to ensure comfortable arrival in Badrinath town before sunset.'
  },
  {
    id: 'ev-ganga-dussehra',
    temple: 'Gangotri Dham & Haridwar',
    shrineId: 'gangotri',
    title: 'Ganga Dussehra Maha Mahotsav',
    dateType: 'Special Festival (Jyeshtha Shukla Dashami)',
    time: 'Full Day Festival (Main Aarti at 07:00 PM)',
    type: 'Annual Festival',
    description: 'Celebrates the descent of sacred River Ganga from the heavens upon Lord Shiva’s locks. Thousand-lamp Deepotsav on Bhagirathi ghats.',
    routeImpact: 'Severe Traffic Surge: Heavy devotee rush along Uttarkashi - Harshil - Gangotri stretch with 3 to 4 hours road delays.',
    aiRecommendation: 'Reserve GMVN guesthouse 3 weeks prior. Add an additional buffer rest day in Harshil Valley to avoid rush.'
  },
  {
    id: 'ev-yamuna-bhaidooj',
    temple: 'Yamunotri Dham',
    shrineId: 'yamunotri',
    title: 'Kapat Closing & Utsav Doli Procession',
    dateType: 'Bhai Dooj (Post-Diwali)',
    time: '12:15 PM Closing Muhurat',
    type: 'Seasonal Closing Ceremony',
    description: 'Winter palanquin procession of Goddess Yamuna journeying from Yamunotri to her winter seat at Kharsali village.',
    routeImpact: 'High: Large local villager gathering along Janki Chatti trek path. Early morning pony bookings saturated.',
    aiRecommendation: 'Stay overnight at Kharsali or Barkot the night prior to comfortably participate in the sacred doli departure.'
  },
  {
    id: 'ev-kashi-ganga-aarti',
    temple: 'Dashashwamedh Ghat, Varanasi',
    shrineId: 'kashi-vishwanath',
    title: 'Grand Dashashwamedh Maha Ganga Aarti',
    dateType: 'Daily',
    time: '06:45 PM - 07:45 PM (Summer) / 06:00 PM (Winter)',
    type: 'Iconic Aarti',
    description: 'Synchronized brass lamp choreography performed by Vedic priests on tiered wooden podiums overlooking the Ganges.',
    routeImpact: 'High Footfall: Ghat approach roads restricted for e-rickshaws after 05:00 PM.',
    aiRecommendation: 'Book a hand-rowed wooden boat by 05:30 PM from Assi or Rajendra Prasad Ghat to view aarti from the tranquil water.'
  },
  {
    id: 'ev-ujjain-bhasma-aarti',
    temple: 'Mahakaleshwar, Ujjain',
    shrineId: 'mahakaleshwar',
    title: 'Divine Dawn Bhasma Aarti',
    dateType: 'Daily',
    time: '04:00 AM - 06:00 AM',
    type: 'Sacred Ritual',
    description: 'Ancient tantric dawn ritual where the Jyotirlinga is sanctified with sacred ash (Bhasma) to the rhythmic chants of Mahamrityunjaya.',
    routeImpact: 'Strict Timing: Entry line opens at 02:30 AM at Gate 4. Online token verification mandatory.',
    aiRecommendation: 'Stay at hotels within walking distance of Mahakal Lok and ensure mandatory traditional unstitched attire (Dhoti/Sola for men, Saree for women).'
  }
];

  ﻿/**
 * SAFARNAMA - LocalStorage & Offline Data Persistence Layer
 */

const STORAGE_KEYS = {
  ACTIVE_ITINERARY: 'safarnama_active_itinerary',
  SAVED_ITINERARIES: 'safarnama_saved_itineraries',
  SAVED_TEMPLES: 'safarnama_saved_temples',
  PACKING_CHECKLIST: 'safarnama_packing_state',
  OFFLINE_PACK: 'safarnama_offline_pack_downloaded',
  USER_PREFERENCES: 'safarnama_user_preferences',
  JOURNAL_ENTRIES: 'safarnama_journal_entries'
};

const Storage = {
  // Active Itinerary
  getActiveItinerary() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ACTIVE_ITINERARY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Error reading active itinerary:', e);
      return null;
    }
  },

  saveActiveItinerary(itinerary) {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_ITINERARY, JSON.stringify(itinerary));
      return true;
    } catch (e) {
      console.error('Error saving active itinerary:', e);
      return false;
    }
  },

  // Saved Itineraries
  getSavedItineraries() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SAVED_ITINERARIES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveItineraryToList(itinerary) {
    try {
      const list = this.getSavedItineraries();
      const existingIdx = list.findIndex(item => item.id === itinerary.id);
      if (existingIdx >= 0) {
        list[existingIdx] = { ...itinerary, updatedAt: new Date().toISOString() };
      } else {
        list.unshift({ ...itinerary, id: itinerary.id || 'yatra-' + Date.now(), createdAt: new Date().toISOString() });
      }
      localStorage.setItem(STORAGE_KEYS.SAVED_ITINERARIES, JSON.stringify(list));
      return true;
    } catch (e) {
      console.error('Error saving to itinerary list:', e);
      return false;
    }
  },

  removeSavedItinerary(id) {
    try {
      const list = this.getSavedItineraries().filter(item => item.id !== id);
      localStorage.setItem(STORAGE_KEYS.SAVED_ITINERARIES, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  },

  // Bookmarked / Saved Temples
  getSavedTemples() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SAVED_TEMPLES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  toggleSaveTemple(temple) {
    try {
      let list = this.getSavedTemples();
      const exists = list.some(t => t.id === temple.id);
      if (exists) {
        list = list.filter(t => t.id !== temple.id);
      } else {
        list.push({
          id: temple.id,
          name: temple.name,
          city: temple.city,
          state: temple.state,
          category: temple.category,
          image: temple.image,
          savedAt: new Date().toISOString()
        });
      }
      localStorage.setItem(STORAGE_KEYS.SAVED_TEMPLES, JSON.stringify(list));
      return !exists; // returns true if now saved, false if removed
    } catch (e) {
      console.error('Error toggling temple:', e);
      return false;
    }
  },

  isTempleSaved(templeId) {
    const list = this.getSavedTemples();
    return list.some(t => t.id === templeId);
  },

  // Packing Checklist
  getPackingState() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PACKING_CHECKLIST);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  },

  savePackingState(stateObj) {
    try {
      localStorage.setItem(STORAGE_KEYS.PACKING_CHECKLIST, JSON.stringify(stateObj));
      return true;
    } catch (e) {
      return false;
    }
  },

  // Offline Pack Download Status
  isOfflinePackDownloaded() {
    try {
      return localStorage.getItem(STORAGE_KEYS.OFFLINE_PACK) === 'true';
    } catch (e) {
      return false;
    }
  },

  setOfflinePackDownloaded(val = true) {
    try {
      localStorage.setItem(STORAGE_KEYS.OFFLINE_PACK, val ? 'true' : 'false');
      return true;
    } catch (e) {
      return false;
    }
  },

  // Journal Entries
  getJournalEntries() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.JOURNAL_ENTRIES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  saveJournalEntry(entry) {
    try {
      const list = this.getJournalEntries();
      list.unshift({ ...entry, id: 'entry-' + Date.now(), createdAt: new Date().toISOString() });
      localStorage.setItem(STORAGE_KEYS.JOURNAL_ENTRIES, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  },

  // Calculate Dynamic Readiness Score (0 to 100%)
  calculateReadinessScore() {
    let score = 0;
    const activeItinerary = this.getActiveItinerary() || (this.getSavedItineraries().length > 0);
    const savedTemples = this.getSavedTemples().length > 0;
    const isOffline = this.isOfflinePackDownloaded();
    const packingState = this.getPackingState();
    
    // Count checked items
    const checkedCount = Object.values(packingState).filter(Boolean).length;
    
    // 1. Itinerary planned: 30%
    if (activeItinerary) score += 30;

    // 2. Offline Pack downloaded: 25%
    if (isOffline) score += 25;

    // 3. Packing checklist progress: up to 30%
    if (checkedCount >= 15) score += 30;
    else if (checkedCount >= 8) score += 20;
    else if (checkedCount >= 1) score += 10;

    // 4. Saved Sacred Shrines / Contacts checked: 15%
    if (savedTemples) score += 15;

    return Math.min(score, 100);
  }
};

  ﻿/**
 * SAFARNAMA - Aarti & Darshan Schedule Conflict Detection Engine
 * Evaluates arrival timestamps against temple darshan windows, aarti hours, and physiological fatigue
 */

function parseTimeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)?/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3] ? match[3].toUpperCase() : null;

  if (period === 'PM' && hours < 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function formatMinutesToTime(totalMinutes) {
  let hours = Math.floor(totalMinutes / 60) % 24;
  const minutes = totalMinutes % 60;
  const period = hours >= 12 ? 'PM' : 'AM';
  if (hours > 12) hours -= 12;
  if (hours === 0) hours = 12;
  const mm = minutes < 10 ? '0' + minutes : minutes;
  const hh = hours < 10 ? '0' + hours : hours;
  return `${hh}:${mm} ${period}`;
}

function evaluateScheduleConflicts(daySegment, preferences = {}) {
  const conflicts = [];
  const suggestions = [];

  const arrivalMin = parseTimeToMinutes(daySegment.expectedArrival || '05:30 PM');
  const departureMin = parseTimeToMinutes(daySegment.departureTime || '07:00 AM');
  const travelDurationHours = daySegment.travelTimeHours || 5;

  // 1. Aarti Conflict Check
  if (daySegment.templeVisit && daySegment.eveningAartiTime) {
    const aartiMin = parseTimeToMinutes(daySegment.eveningAartiTime);
    // Devotees need at least 30 mins before aarti starts to get into queue/courtyard
    if (arrivalMin > aartiMin) {
      const diffMin = arrivalMin - aartiMin;
      conflicts.push({
        type: 'AARTI_CONFLICT',
        severity: 'critical',
        title: '🔴 AARTI CONFLICT DETECTED',
        description: `Your estimated arrival at ${daySegment.expectedArrival} is ${diffMin} minutes AFTER the sacred Evening Aarti (${daySegment.eveningAartiTime}).`,
        suggestedFix: `Depart from ${daySegment.fromLocation} earlier by at least ${Math.ceil((diffMin + 45) / 30) * 30} minutes (recommended departure: ${formatMinutesToTime(departureMin - (diffMin + 45))}).`
      });
      suggestions.push(`Leave earlier (${formatMinutesToTime(departureMin - (diffMin + 45))}) to reach before evening aarti and secure courtyard entry.`);
    } else if (arrivalMin > (aartiMin - 30)) {
      conflicts.push({
        type: 'AARTI_TIGHT_WINDOW',
        severity: 'warning',
        title: '🟡 TIGHT AARTI ARRIVAL WINDOW',
        description: `You will arrive at ${daySegment.expectedArrival}, only ${aartiMin - arrivalMin} minutes before Evening Aarti (${daySegment.eveningAartiTime}). Queue line may be closed.`,
        suggestedFix: 'Advance morning departure by 45 minutes to guarantee inner courtyard entry.'
      });
    }
  }

  // 2. Darshan Window & Afternoon Bhog Closure Check
  if (daySegment.templeVisit && daySegment.afternoonBreak) {
    // Example afternoon break: 1:00 PM (780 min) to 4:00 PM (960 min)
    const breakStartMin = parseTimeToMinutes(daySegment.afternoonBreak.start || '01:00 PM');
    const breakEndMin = parseTimeToMinutes(daySegment.afternoonBreak.end || '04:00 PM');

    if (arrivalMin >= breakStartMin && arrivalMin < breakEndMin) {
      const waitTime = breakEndMin - arrivalMin;
      conflicts.push({
        type: 'DARSHAN_CLOSURE_WARNING',
        severity: 'warning',
        title: '🟡 DARSHAN TIMING WARNING (AFTERNOON BHOG)',
        description: `Temple sanctum is closed for afternoon Bhog & Shringar between ${daySegment.afternoonBreak.start} and ${daySegment.afternoonBreak.end}. Your arrival at ${daySegment.expectedArrival} means a ${waitTime} minute wait outside.`,
        suggestedFix: `Plan a lunch / scenic rest halt at ${daySegment.suggestedHalt || 'en-route town'} or arrive by ${formatMinutesToTime(breakStartMin - 45)}.`
      });
      suggestions.push(`Temple is closed 1:00 PM - 4:00 PM for Bhog. AI suggests taking an en-route riverside lunch halt.`);
    }
  }

  // 3. Excessive Road Travel Check (Mountain Ghat Safety)
  if (travelDurationHours > 7.5) {
    conflicts.push({
      type: 'OVERLOADED_TRAVEL_DAY',
      severity: 'warning',
      title: '🟡 OVERLOADED TRAVEL DAY (> 8 HOURS ROAD)',
      description: `Schedule contains ${travelDurationHours} hours of continuous mountain driving on winding single-lane ghats. Night driving in Garhwal hills is restricted past 8:00 PM.`,
      suggestedFix: 'Insert an overnight halt at Barkot or Guptkashi to prevent mountain fatigue and motion sickness.'
    });
    suggestions.push('Your current schedule contains excessive road travel. Consider an overnight halt.');
  }

  // 4. Mobility / Low Walking vs Strenuous Trek Check
  if (preferences.mobility === 'palki' || preferences.walking === 'low' || preferences.travellerType?.includes('Elderly') || preferences.travellerType?.includes('Senior')) {
    if (daySegment.trekDistanceKm && daySegment.trekDistanceKm > 4 && daySegment.selectedTransport === 'Trek') {
      conflicts.push({
        type: 'MOBILITY_ASSISTANCE_REQUIRED',
        severity: 'info',
        title: 'ℹ️ LOW WALKING PREFERENCE DETECTED',
        description: `${daySegment.toLocation} involves a ${daySegment.trekDistanceKm} km steep uphill trek. Standard foot trek is not recommended for seniors or low walking capacity.`,
        suggestedFix: 'AI recommends selecting Palki (Doli) or Government Helicopter service.'
      });
      suggestions.push('Low walking / senior preference detected. Consider Palki or Helicopter assistance for comfort.');
    }
  }

  // 5. Train Outbound vs Road Transfer Check
  if (preferences.outboundTransport === 'train' && daySegment.dayNumber === 1) {
    suggestions.push('Train arrival at Haridwar requires an immediate 4.5-hour road ascent to Barkot. Start by 08:00 AM.');
  }

  // 6. Private Cab efficiency
  if (preferences.outboundTransport === 'cab' || preferences.outboundTransport === 'car') {
    suggestions.push('Private cab provides flexibility for instant scenic photo stops at Devprayag & Rudraprayag confluences.');
  }

  return {
    conflicts,
    suggestions,
    hasCriticalConflict: conflicts.some(c => c.severity === 'critical'),
    hasWarning: conflicts.some(c => c.severity === 'warning')
  };
}

  ﻿/**
 * SAFARNAMA - Multi-Variable Dynamic Budget & Trip Cost Estimator
 */

function calculateTripBudget(params) {
  const {
    travellerCount = 2,
    tripDurationDays = 10,
    budgetTier = 'moderate', // 'economy' | 'moderate' | 'premium'
    outboundTransport = 'train', // 'flight' | 'train' | 'bus' | 'car' | 'cab' | 'own'
    internalTransport = 'cab', // 'bus' | 'shared_taxi' | 'cab' | 'helicopter' | 'trek' | 'palki'
    mobility = 'none' // 'palki' | 'pony' | 'wheelchair' | 'none'
  } = params;

  const count = Math.max(1, parseInt(travellerCount, 10));
  const days = Math.max(1, parseInt(tripDurationDays, 10));
  const roomsNeeded = Math.ceil(count / 2);

  // 1. Outbound Transport Cost (Round trip per person / vehicle)
  let outboundPerPerson = 0;
  let outboundPerVehicle = 0;

  switch (outboundTransport) {
    case 'flight':
      outboundPerPerson = 7500; // Delhi/Mumbai/Bengaluru to Dehradun (Jolly Grant)
      break;
    case 'train':
      outboundPerPerson = 1600; // 3rd/2nd AC to Haridwar/Rishikesh/Kathgodam
      break;
    case 'bus':
      outboundPerPerson = 850; // Volvo / Deluxe State Transport
      break;
    case 'car':
    case 'cab':
      outboundPerVehicle = 18000; // Dedicated round trip cab from Delhi/NCR to Gateway
      break;
    case 'own':
      outboundPerVehicle = 8000; // Fuel & Highway Tolls
      break;
    default:
      outboundPerPerson = 1500;
  }

  const totalOutboundTransport = (outboundPerPerson * count) + outboundPerVehicle;

  // 2. Internal Mountain Circuit Transport Cost
  let internalDailyCost = 0;
  let specialTransitTotal = 0;

  switch (internalTransport) {
    case 'helicopter':
      // Dedicated cab for road legs + Kedarnath Heli ticket
      internalDailyCost = 4200; // Cab for mountain days
      specialTransitTotal = 8500 * count; // Kedarnath Heli Return
      break;
    case 'palki':
      internalDailyCost = 4200;
      specialTransitTotal = 9500 * count; // Palki for Yamunotri + Kedarnath
      break;
    case 'cab':
      internalDailyCost = 4500; // Dedicated Innova/Ertiga per day for circuit
      break;
    case 'shared_taxi':
      internalDailyCost = 650 * count; // Per head shared Sumo/Bolero
      break;
    case 'bus':
      internalDailyCost = 400 * count; // UTC / GMOU mountain buses
      break;
    case 'trek':
    default:
      internalDailyCost = 3500; // Basic road support
  }

  // Additional mobility cost
  if (mobility === 'palki' && internalTransport !== 'palki') {
    specialTransitTotal += 8000 * count;
  } else if (mobility === 'pony') {
    specialTransitTotal += 3500 * count;
  }

  const totalInternalTransport = (internalDailyCost * (days - 1)) + specialTransitTotal;

  // 3. Accommodation Cost (Per Room Per Night)
  let roomRatePerNight = 1800; // Moderate GMVN / 3-star standard
  if (budgetTier === 'economy') roomRatePerNight = 950; // Ashram / GMVN Dorm / Basic lodge
  if (budgetTier === 'premium') roomRatePerNight = 4800; // Luxury mountain resort / boutique camps

  const totalAccommodation = roomRatePerNight * roomsNeeded * (days - 1);

  // 4. Food, Hydration & Prasad (Per Person Per Day)
  let foodPerPersonPerDay = 650;
  if (budgetTier === 'economy') foodPerPersonPerDay = 350;
  if (budgetTier === 'premium') foodPerPersonPerDay = 1400;

  const totalFoodPrasad = foodPerPersonPerDay * count * days;

  // 5. Special Puja, Temple Offerings, Bio Passes, Porter/Guide
  let pujaAndPortersPerPerson = 1200;
  if (budgetTier === 'economy') pujaAndPortersPerPerson = 450;
  if (budgetTier === 'premium') pujaAndPortersPerPerson = 3800; // VIP Abhishek, priority queues, personal guide

  const totalPujaAndPorters = pujaAndPortersPerPerson * count;

  // 6. Emergency & Weather Disruption Buffer (12%)
  const subtotal = totalOutboundTransport + totalInternalTransport + totalAccommodation + totalFoodPrasad + totalPujaAndPorters;
  const emergencyBuffer = Math.round(subtotal * 0.12);

  const grandTotal = subtotal + emergencyBuffer;
  const perPerson = Math.round(grandTotal / count);
  const perPersonPerDay = Math.round(perPerson / days);

  return {
    grandTotal,
    perPerson,
    perPersonPerDay,
    breakdown: {
      outboundTransport: totalOutboundTransport,
      internalTransport: totalInternalTransport,
      accommodation: totalAccommodation,
      foodAndPrasad: totalFoodPrasad,
      pujaAndPermits: totalPujaAndPorters,
      emergencyBuffer: emergencyBuffer
    },
    meta: {
      travellers: count,
      days: days,
      rooms: roomsNeeded,
      tier: budgetTier,
      isEstimate: true,
      disclaimer: 'SAMPLE ESTIMATE — Actual costs vary depending on season peak (May-June) and official government rates.'
    }
  };
}

  /**
 * SAFARNAMA - Location & Reverse Geocoding Utility
 */

async function detectCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        let cityName = 'Current Location';
        let stateName = '';
        let fullAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;

        try {
          // Free OpenStreetMap Nominatim Reverse Geocoding
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
            { headers: { 'User-Agent': 'Safarnama-Pilgrimage-App' } }
          );
          if (response.ok) {
            const data = await response.json();
            const addr = data.address || {};
            cityName = addr.city || addr.town || addr.village || addr.state_district || addr.county || 'Detected City';
            stateName = addr.state || '';
            fullAddress = `${cityName}${stateName ? ', ' + stateName : ''}`;
          }
        } catch (e) {
          console.log('Reverse geocoding fallback to coords');
        }

        resolve({
          latitude,
          longitude,
          accuracy: Math.round(accuracy),
          cityName,
          stateName,
          fullAddress,
          mapsUrl: `https://maps.google.com/?q=${latitude},${longitude}`
        });
      },
      (error) => {
        reject(error);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
}

const nearbyHelpFacilities = [
  {
    category: 'Hospital & Trauma',
    name: 'AIIMS Rishikesh & Mountain Emergency Center',
    location: 'Virbhadra Road, Rishikesh',
    distance: '3.2 km from Gateway',
    contact: '0135-2462932 / 108',
    open24x7: true,
    icon: '🏥'
  },
  {
    category: 'District Hospital',
    name: 'District Combined Hospital Rudraprayag (Kedarnath Base)',
    location: 'Belni, Rudraprayag',
    distance: 'Direct route to Sonprayag',
    contact: '01364-233340',
    open24x7: true,
    icon: '🏨'
  },
  {
    category: 'SDRF Rescue Camp',
    name: 'State Disaster Response Force (SDRF) Sonprayag Post',
    location: 'Sonprayag Barrier, Gaurikund Route',
    distance: 'Base of Kedarnath Trek',
    contact: '1070 / 01364-233727',
    open24x7: true,
    icon: '🛡️'
  },
  {
    category: 'Army Medical Aid',
    name: 'Military Hospital & Mountain High-Altitude Clinic',
    location: 'Joshimath Cantonment (Badrinath Route)',
    distance: '42 km before Badrinath',
    contact: '01372-222125',
    open24x7: true,
    icon: '🎖️'
  },
  {
    category: 'Police Station',
    name: 'Char Dham Tourism Police Helpdesk Haridwar',
    location: 'Near Railway Station & Har Ki Pauri',
    distance: '1.1 km from Har Ki Pauri',
    contact: '112 / 01334-227000',
    open24x7: true,
    icon: '👮'
  },
  {
    category: 'Emergency Pharmacy',
    name: '24x7 Jan Aushadhi & Oxygen Supply Depot',
    location: 'Janki Chatti Base Camp (Yamunotri Route)',
    distance: 'Start of Yamunotri Trek',
    contact: '108 Ambulance Dispatch',
    open24x7: true,
    icon: '💊'
  }
];

  /**
 * SAFARNAMA - Module 1: Yatra Khoj (Homepage & Discovery Hub)
 */


function renderHomeKhoj(container, app) {
  container.innerHTML = `
    <!-- Advisory Banner -->
    <div class="bg-amber-50 border-b border-amber-200 text-amber-900 text-xs py-2 px-4 text-center flex items-center justify-center gap-2">
      <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-200 text-amber-900">2026 Advisory</span>
      <span>Char Dham biometric passes & helicopter tokens are active. Always verify slots with official portals.</span>
      <button id="banner-check-weather-btn" class="font-bold underline ml-2 hover:text-amber-950">Check Safety &rarr;</button>
    </div>

    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F4EFE6] to-[#FAF7F2] pt-8 pb-16 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 border border-orange-200 text-orange-800 text-xs font-medium">
            <span>🕉️</span><span>SMART CHAR DHAM COMPANION & PILGRIMAGE PLANNER</span>
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-900 leading-tight">
            Discover Sacred Journeys Across India
          </h1>

          <p class="text-base text-stone-700 leading-relaxed font-sans">
            Every step of the yatra, looked after. Find sacred shrines, compare travel options, check real-time darshan timings, and plan a seamless, safe pilgrimage with AI assistance.
          </p>

          <!-- Elevation Route -->
          <div class="bg-white/85 backdrop-blur rounded-2xl p-4 border border-stone-200 shadow-sm">
            <div class="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 flex justify-between">
              <span>Sacred Himalayan Circuit</span>
              <span class="text-orange-700">Clockwise Parikrama</span>
            </div>
            <div class="grid grid-cols-4 gap-2 text-center">
              <div class="p-2 rounded-xl bg-orange-50 border border-orange-100 hover:border-orange-300 cursor-pointer" data-shrine-click="yamunotri">
                <div class="text-[10px] text-orange-700 font-bold">1. WEST</div>
                <div class="font-serif font-bold text-stone-900 text-xs sm:text-sm">Yamunotri</div>
                <div class="text-[10px] font-mono text-stone-500">3,293 m</div>
              </div>
              <div class="p-2 rounded-xl bg-orange-50 border border-orange-100 hover:border-orange-300 cursor-pointer" data-shrine-click="gangotri">
                <div class="text-[10px] text-orange-700 font-bold">2. NORTH</div>
                <div class="font-serif font-bold text-stone-900 text-xs sm:text-sm">Gangotri</div>
                <div class="text-[10px] font-mono text-stone-500">3,100 m</div>
              </div>
              <div class="p-2 rounded-xl bg-orange-50 border border-orange-100 hover:border-orange-300 cursor-pointer" data-shrine-click="kedarnath">
                <div class="text-[10px] text-orange-700 font-bold">3. CENTRAL</div>
                <div class="font-serif font-bold text-stone-900 text-xs sm:text-sm">Kedarnath</div>
                <div class="text-[10px] font-mono text-stone-500">3,583 m</div>
              </div>
              <div class="p-2 rounded-xl bg-orange-50 border border-orange-100 hover:border-orange-300 cursor-pointer" data-shrine-click="badrinath">
                <div class="text-[10px] text-orange-700 font-bold">4. EAST</div>
                <div class="font-serif font-bold text-stone-900 text-xs sm:text-sm">Badrinath</div>
                <div class="text-[10px] font-mono text-stone-500">3,300 m</div>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button id="hero-plan-btn" class="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold shadow-md transition-all flex items-center gap-2">
              <span>✨ Plan My Yatra with AI</span>
            </button>
            <button id="hero-explore-btn" class="px-5 py-3 rounded-xl bg-white border border-stone-300 text-stone-800 font-semibold hover:bg-stone-50 transition-all">
              <span>🏔️ Explore Char Dham</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] group">
            <img src="https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80" alt="Kedarnath Temple" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
            <div class="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent"></div>
            <div class="absolute bottom-0 inset-x-0 p-6 text-white">
              <div class="text-xs font-mono text-amber-300">Altitude 3,583 m • Jyotirlinga</div>
              <h3 class="text-2xl font-serif font-bold">Shri Kedarnath Dham</h3>
              <p class="text-xs text-stone-200 mt-1">Eternal shrine of Lord Shiva standing majestic amidst Garhwal snow peaks.</p>
              <div class="mt-2 text-xs text-emerald-300 font-semibold">🟢 Road/Trek Status: Clear | Evening Aarti: 06:30 PM</div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Modern Travel Search Card -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
      <div class="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-stone-100 pb-4">
          <div>
            <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Start Your Pilgrimage</span>
            <h2 class="text-xl sm:text-2xl font-serif font-bold text-stone-900">Find Sacred Routes & Custom Timelines</h2>
          </div>
          <div class="flex items-center gap-2 text-xs text-stone-500">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>AI conflict detection & temple schedules ready</span>
          </div>
        </div>

        <form id="home-search-form" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            
            <div class="space-y-1.5">
              <label class="block text-xs font-bold text-stone-600 uppercase tracking-wider">📍 From</label>
              <input type="text" id="search-from" placeholder="Where are you starting from?" value="Delhi / NCR" class="w-full px-3 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:ring-2 focus:ring-orange-500 outline-none" required />
            </div>

            <div class="space-y-1.5">
              <label class="block text-xs font-bold text-stone-600 uppercase tracking-wider">🛕 To (Destination)</label>
              <select id="search-to" class="w-full px-3 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:ring-2 focus:ring-orange-500 outline-none bg-white">
                <option value="char-dham" selected>Complete Char Dham (4 Dhams)</option>
                <option value="kedarnath-badrinath">Do Dham (Kedarnath + Badrinath)</option>
                <option value="yamunotri-gangotri">Do Dham (Yamunotri + Gangotri)</option>
                <option value="kedarnath">Shri Kedarnath Dham Solo</option>
                <option value="badrinath">Shri Badrinath Dham Solo</option>
                <option value="kashi-vishwanath">Kashi Vishwanath (Varanasi)</option>
                <option value="somnath">Somnath Jyotirlinga (Gujarat)</option>
                <option value="tirupati">Tirupati Balaji (Andhra)</option>
                <option value="puri">Jagannath Puri (Odisha)</option>
                <option value="ayodhya">Ayodhya Ram Mandir</option>
              </select>
            </div>

            <div class="space-y-1.5">
              <label class="block text-xs font-bold text-stone-600 uppercase tracking-wider">📅 Departure</label>
              <input type="date" id="search-departure" value="2026-05-15" class="w-full px-3 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>

            <div class="space-y-1.5">
              <label class="block text-xs font-bold text-stone-600 uppercase tracking-wider">📅 Return</label>
              <input type="date" id="search-return" value="2026-05-25" class="w-full px-3 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>

            <div class="space-y-1.5">
              <label class="block text-xs font-bold text-stone-600 uppercase tracking-wider">👥 Travellers</label>
              <select id="search-travellers" class="w-full px-3 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:ring-2 focus:ring-orange-500 outline-none bg-white">
                <option value="1">1 Solo Pilgrim</option>
                <option value="2">2 Travellers (Couple / Friends)</option>
                <option value="4" selected>4 Travellers (Family)</option>
                <option value="6">6 Travellers (Family with Seniors)</option>
                <option value="8">8+ Group Yatra</option>
              </select>
            </div>
          </div>

          <div class="pt-2 border-t border-stone-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <span class="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">How would you like to travel?</span>
              <div class="inline-flex flex-wrap p-1 bg-stone-100 rounded-xl border border-stone-200" id="transport-mode-pills">
                <button type="button" data-mode="flight" class="px-3.5 py-2 rounded-lg text-xs font-semibold text-stone-700 hover:text-stone-900 flex items-center gap-1"><span>✈️</span> Flight</button>
                <button type="button" data-mode="train" class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-white text-orange-800 shadow-sm border border-stone-200 flex items-center gap-1 active-transport"><span>🚆</span> Train</button>
                <button type="button" data-mode="bus" class="px-3.5 py-2 rounded-lg text-xs font-semibold text-stone-700 hover:text-stone-900 flex items-center gap-1"><span>🚌</span> Bus</button>
                <button type="button" data-mode="car" class="px-3.5 py-2 rounded-lg text-xs font-semibold text-stone-700 hover:text-stone-900 flex items-center gap-1"><span>🚗</span> Road / Private Car</button>
              </div>
            </div>

            <button type="submit" class="w-full md:w-auto px-8 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-base shadow-md shadow-orange-600/25 transition-all flex items-center justify-center gap-2">
              <span>Search Journey</span>
              <span>&rarr;</span>
            </button>
          </div>
        </form>
      </div>
    </section>

    <!-- Quick Actions -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="text-xs font-bold text-stone-500 uppercase tracking-wider mb-4">Quick Yatra Companion Tools</div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <button id="qa-plan-btn" class="p-4 rounded-2xl bg-white border border-stone-200 hover:border-orange-300 hover:shadow-md transition-all text-left">
          <div class="text-2xl mb-1">✨</div>
          <div class="font-bold text-stone-900 text-sm">Plan a Yatra</div>
          <div class="text-[11px] text-stone-500">AI custom route</div>
        </button>
        <button id="qa-weather-btn" class="p-4 rounded-2xl bg-white border border-stone-200 hover:border-orange-300 hover:shadow-md transition-all text-left">
          <div class="text-2xl mb-1">⛅</div>
          <div class="font-bold text-stone-900 text-sm">Check Weather</div>
          <div class="text-[11px] text-stone-500">Live mountain alerts</div>
        </button>
        <button id="qa-sos-btn" class="p-4 rounded-2xl bg-rose-50 border border-rose-200 hover:border-rose-300 hover:shadow-md transition-all text-left">
          <div class="text-2xl mb-1">🚨</div>
          <div class="font-bold text-rose-900 text-sm">Emergency Help</div>
          <div class="text-[11px] text-rose-700">112 & 108 SOS</div>
        </button>
        <button id="qa-offline-btn" class="p-4 rounded-2xl bg-white border border-stone-200 hover:border-orange-300 hover:shadow-md transition-all text-left">
          <div class="text-2xl mb-1">📥</div>
          <div class="font-bold text-stone-900 text-sm">Offline Pack</div>
          <div class="text-[11px] text-stone-500">PWA survival pack</div>
        </button>
        <button id="qa-nearby-btn" class="p-4 rounded-2xl bg-white border border-stone-200 hover:border-orange-300 hover:shadow-md transition-all text-left">
          <div class="text-2xl mb-1">🧭</div>
          <div class="font-bold text-stone-900 text-sm">Explore Nearby</div>
          <div class="text-[11px] text-stone-500">Treks & sights</div>
        </button>
      </div>
    </section>

    <!-- Char Dham Spotlight -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Garhwal Himalayas</span>
          <h2 class="text-2xl sm:text-3xl font-serif font-bold text-stone-900">The Holy Char Dham Shrines</h2>
        </div>
        <p class="text-sm text-stone-600 max-w-md">Detailed access routes, altitudes, morning aarti, and darshan timings for the four sacred Dhams.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        ${charDhamShrines.map(shrine => `
          <div class="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all flex flex-col group">
            <div class="relative h-52 overflow-hidden bg-stone-100">
              <img src="${shrine.image}" alt="${shrine.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <div class="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur text-white text-[11px] font-mono">${shrine.altitude}</div>
              <div class="absolute top-3 right-3 px-2 py-0.5 rounded bg-orange-600/90 text-white text-[11px] font-semibold">${shrine.deity}</div>
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div class="text-xs font-semibold text-orange-700 uppercase">${shrine.district}, Uttarakhand</div>
                <h3 class="text-xl font-serif font-bold text-stone-900 mt-0.5">${shrine.name} <span class="text-sm text-stone-500 font-normal">(${shrine.hindiName})</span></h3>
                <p class="text-xs text-stone-600 mt-1 line-clamp-2">${shrine.significance}</p>
              </div>
              <div class="bg-stone-50 rounded-xl p-3 text-xs space-y-1 border border-stone-100">
                <div class="flex justify-between"><span class="text-stone-500">Access:</span><span class="font-medium text-stone-800">${shrine.roadAccess.split(',')[0]}</span></div>
                <div class="flex justify-between"><span class="text-stone-500">Evening Aarti:</span><span class="font-semibold text-orange-800">${shrine.timings.eveningAarti.split(' ')[0]} ${shrine.timings.eveningAarti.split(' ')[1]}</span></div>
              </div>
              <button data-view-shrine="${shrine.id}" class="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-orange-600 text-white text-xs font-semibold transition-colors">View Details & Timings &rarr;</button>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Sacred India Categories -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-stone-200">
      <div class="text-center max-w-2xl mx-auto mb-10">
        <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Sacred Geography</span>
        <h2 class="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mt-1">Explore Sacred India</h2>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        ${sacredCategories.map(cat => `
          <div data-category-click="${cat.id}" class="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all aspect-[16/10] group cursor-pointer border border-stone-200">
            <img src="${cat.image}" alt="${cat.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent"></div>
            <div class="absolute inset-0 p-5 flex flex-col justify-between text-white">
              <div class="flex justify-between items-start">
                <span class="text-2xl">${cat.icon}</span>
                <span class="px-2 py-0.5 rounded-full bg-white/20 text-[11px] font-semibold">${cat.count}</span>
              </div>
              <div>
                <div class="text-xs text-amber-300 font-serif">${cat.hindi}</div>
                <h3 class="text-xl font-serif font-bold text-white mt-0.5">${cat.title}</h3>
                <p class="text-xs text-stone-200 mt-1 line-clamp-2">${cat.description}</p>
                <div class="mt-2 text-xs font-semibold text-amber-300 group-hover:translate-x-1 transition-transform">Explore Shrines &rarr;</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Popular Pilgrimages -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-stone-200">
      <div class="flex justify-between items-end mb-8">
        <div>
          <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Top Sacred Destinations</span>
          <h2 class="text-2xl sm:text-3xl font-serif font-bold text-stone-900">Popular Pilgrimage Destinations</h2>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${popularPilgrimages.map(dest => `
          <div class="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-lg transition-all flex flex-col group">
            <div class="relative h-44 overflow-hidden bg-stone-100">
              <img src="${dest.image}" alt="${dest.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <div class="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-mono">${dest.altitude}</div>
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div class="text-[10px] font-bold text-orange-700 uppercase">${dest.location}</div>
                <h3 class="text-base font-serif font-bold text-stone-900 mt-0.5">${dest.name}</h3>
                <p class="text-xs text-stone-600 mt-1 line-clamp-2">${dest.shortDesc}</p>
              </div>
              <button data-plan-for="${dest.id}" class="w-full py-2 rounded-xl bg-orange-50 hover:bg-orange-600 text-orange-800 hover:text-white text-xs font-bold transition-all">Plan Yatra to ${dest.name.split(' ')[0]}</button>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Why Safarnama -->
    <section class="bg-gradient-to-b from-[#F5EFEB] to-[#FAF7F2] py-16 px-4 sm:px-6 lg:px-8 border-t border-b border-stone-200">
      <div class="max-w-7xl mx-auto">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">The Safarnama Promise</span>
          <h2 class="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mt-1">Why Choose Safarnama?</h2>
          <p class="text-sm text-stone-600 mt-2">A serene, technology-empowered companion tailored specifically for authentic Hindu pilgrimage planning.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-2">
            <div class="text-3xl mb-2">🧭</div>
            <h3 class="text-base font-serif font-bold text-stone-900">Discover Sacred Places</h3>
            <p class="text-xs text-stone-600">Explore Hindu pilgrimage destinations, 12 Jyotirlingas, and 51 Shakti Peethas with authentic histories.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-2">
            <div class="text-3xl mb-2">⚡</div>
            <h3 class="text-base font-serif font-bold text-stone-900">Plan Your Journey</h3>
            <p class="text-xs text-stone-600">Compare train, flight, bus, or cab options with automatic temple timing and Aarti alignment.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-2">
            <div class="text-3xl mb-2">🛡️</div>
            <h3 class="text-base font-serif font-bold text-stone-900">Travel With Ease</h3>
            <p class="text-xs text-stone-600">Real-time weather watch, mountain safety, 112/108 SOS help, and altitude sickness guides.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-2">
            <div class="text-3xl mb-2">🪔</div>
            <h3 class="text-base font-serif font-bold text-stone-900">Meaningful Faith</h3>
            <p class="text-xs text-stone-600">A peaceful spiritual companion built around reverence, faith, and offline readiness.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Etiquette Banner -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="bg-stone-900 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden">
        <div class="max-w-3xl space-y-3 relative z-10">
          <span class="text-xs font-bold text-amber-400 uppercase tracking-widest">Sanctity & Etiquette</span>
          <h2 class="text-2xl sm:text-3xl font-serif font-bold">Before You Enter Sacred Shrines</h2>
          <p class="text-stone-300 text-sm leading-relaxed">Always respect local dress codes (modest traditional attire), remove footwear at designated stands, observe silence in the sanctum, and adhere strictly to photography restrictions.</p>
          <div class="pt-2 flex flex-wrap gap-4 text-xs text-stone-200">
            <div><span class="text-amber-400">✓</span> Modest Attire Compulsory</div>
            <div><span class="text-amber-400">✓</span> Footwear Prohibited Inside</div>
            <div><span class="text-amber-400">✓</span> Strictly No Leather (Somnath/Puri)</div>
          </div>
        </div>
      </div>
    </section>
  `;

  attachHomeEvents(container, app);
}

function attachHomeEvents(container, app) {
  container.querySelector('#banner-check-weather-btn')?.addEventListener('click', () => app.navigate('saathi'));
  container.querySelector('#hero-plan-btn')?.addEventListener('click', () => app.navigate('planner'));
  container.querySelector('#hero-explore-btn')?.addEventListener('click', () => app.navigate('explore'));

  container.querySelector('#qa-plan-btn')?.addEventListener('click', () => app.navigate('planner'));
  container.querySelector('#qa-weather-btn')?.addEventListener('click', () => app.navigate('saathi'));
  container.querySelector('#qa-sos-btn')?.addEventListener('click', () => app.openEmergencyModal());
  container.querySelector('#qa-offline-btn')?.addEventListener('click', () => app.navigate('offline'));
  container.querySelector('#qa-nearby-btn')?.addEventListener('click', () => app.navigate('explore'));

  const transportPills = container.querySelectorAll('#transport-mode-pills button');
  let selectedTransport = 'train';
  transportPills.forEach(btn => {
    btn.addEventListener('click', () => {
      transportPills.forEach(b => {
        b.classList.remove('bg-white', 'text-orange-800', 'shadow-sm', 'border', 'border-stone-200', 'active-transport');
        b.classList.add('text-stone-700');
      });
      btn.classList.add('bg-white', 'text-orange-800', 'shadow-sm', 'border', 'border-stone-200', 'active-transport');
      btn.classList.remove('text-stone-700');
      selectedTransport = btn.getAttribute('data-mode');
    });
  });

  const searchForm = container.querySelector('#home-search-form');
  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fromVal = container.querySelector('#search-from').value;
    const toVal = container.querySelector('#search-to').value;
    const depVal = container.querySelector('#search-departure').value;
    const retVal = container.querySelector('#search-return').value;
    const travellersVal = container.querySelector('#search-travellers').value;

    app.navigate('planner', {
      startingLocation: fromVal,
      destination: toVal,
      departureDate: depVal,
      returnDate: retVal,
      travellers: travellersVal,
      outboundTransport: selectedTransport
    });
  });

  container.querySelectorAll('[data-shrine-click], [data-view-shrine]').forEach(el => {
    el.addEventListener('click', () => {
      const shrineId = el.getAttribute('data-shrine-click') || el.getAttribute('data-view-shrine');
      app.openTempleDetails(shrineId);
    });
  });

  container.querySelectorAll('[data-plan-for]').forEach(el => {
    el.addEventListener('click', () => {
      const destId = el.getAttribute('data-plan-for');
      app.navigate('planner', { destination: destId });
    });
  });
}

  /**
 * SAFARNAMA - Module 2: AI-Powered Char Dham Yatra Planner & Smart Route Engine
 */







function renderAiPlanner(container, app, initialParams = {}) {
  // Default state initialized neutrally
  const state = {
    startingLocation: initialParams.startingLocation || 'Delhi / NCR',
    destination: initialParams.destination || 'char-dham',
    departureDate: initialParams.departureDate || '2026-05-15',
    returnDate: initialParams.returnDate || '2026-05-25',
    tripDurationDays: 10,
    travellerCount: parseInt(initialParams.travellers || '4', 10),
    travellerType: 'Family with Children',
    budgetTier: 'moderate',
    outboundTransport: initialParams.outboundTransport || 'train',
    internalTransport: 'cab',
    mobility: 'none',
    walking: 'moderate',
    travelPace: 'standard',
    restPreference: 'balanced',
    activeRouteStrategy: 'ai_recommended', // 'ai_recommended' | 'fastest' | 'comfortable' | 'budget'
    eventFilter: 'during_trip',
    customStops: [
      { id: 'stop-1', name: 'Yamunotri Dham', day: 2, enabled: true },
      { id: 'stop-2', name: 'Gangotri Dham', day: 4, enabled: true },
      { id: 'stop-3', name: 'Kedarnath Jyotirlinga', day: 6, enabled: true },
      { id: 'stop-4', name: 'Badrinath Dham', day: 8, enabled: true },
      { id: 'stop-5', name: 'Mana Village & Rishikesh', day: 9, enabled: true }
    ],
    // Force conflict toggle for testing scenarios F & G
    simulateLateArrival: false,
    simulateAfternoonClosure: false
  };

  function render() {
    const itineraryData = generateItineraryPlan(state);
    const budgetData = calculateTripBudget({
      travellerCount: state.travellerCount,
      tripDurationDays: state.tripDurationDays,
      budgetTier: state.budgetTier,
      outboundTransport: state.outboundTransport,
      internalTransport: state.internalTransport,
      mobility: state.mobility
    });

    container.innerHTML = `
      <!-- Planner Header & Quick Scenario Presets -->
      <section class="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-stone-800">
        <div class="max-w-7xl mx-auto space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-semibold border border-orange-500/30 mb-2">
                <span>✨ AI ITINERARY GENERATOR</span>
              </div>
              <h1 class="text-3xl sm:text-4xl font-serif font-bold text-white">Smart Char Dham Yatra Planner</h1>
              <p class="text-xs sm:text-sm text-stone-300 max-w-2xl mt-1">
                Generate a personalized, safety-verified pilgrimage itinerary with automatic temple timing alignment, darshan slots, and mountain road pacing.
              </p>
            </div>
            
            <div class="flex items-center gap-3">
              <button id="save-itinerary-top-btn" class="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5">
                <span>💾 Save Itinerary</span>
              </button>
              <button id="print-itinerary-btn" class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-all flex items-center gap-1.5">
                <span>🖨️ Export / Print</span>
              </button>
            </div>
          </div>

          <!-- Evaluation Scenario Selector (Quick 1-Click Tests) -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2">
            <div class="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center justify-between">
              <span>⚡ Test Demo Scenarios (Scenarios A through J)</span>
              <span class="text-[11px] text-stone-400 font-normal">Click any preset to test edge cases instantly</span>
            </div>
            <div class="flex flex-wrap gap-2 text-xs" id="scenario-preset-buttons">
              <button data-scenario="A" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-orange-600 text-white transition-all font-medium">Scenario A: Family + Car</button>
              <button data-scenario="B" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-orange-600 text-white transition-all font-medium">Scenario B: Elderly + Palki</button>
              <button data-scenario="C" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-orange-600 text-white transition-all font-medium">Scenario C: Solo + Train + Trek</button>
              <button data-scenario="D" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-orange-600 text-white transition-all font-medium">Scenario D: Family + Bus</button>
              <button data-scenario="E" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-orange-600 text-white transition-all font-medium">Scenario E: Flight + Fastest</button>
              <button data-scenario="F" class="px-3 py-1.5 rounded-lg bg-rose-600/60 hover:bg-rose-600 text-white transition-all font-bold">Scenario F: Aarti Conflict Demo</button>
              <button data-scenario="G" class="px-3 py-1.5 rounded-lg bg-amber-600/60 hover:bg-amber-600 text-white transition-all font-bold">Scenario G: Darshan Closure Warning</button>
              <button data-scenario="H" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-orange-600 text-white transition-all font-medium">Scenario H: Overloaded Day</button>
              <button data-scenario="I" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-orange-600 text-white transition-all font-medium">Scenario I: Budget Route</button>
              <button data-scenario="J" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-orange-600 text-white transition-all font-medium">Scenario J: Premium Luxury</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Planner Grid -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <!-- Left Column: Inputs & Controls (4 cols) -->
          <div class="lg:col-span-4 space-y-6">
            
            <div class="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-5">
              <div class="border-b border-stone-100 pb-3 flex justify-between items-center">
                <h2 class="font-serif font-bold text-stone-900 text-lg">Yatra Parameters</h2>
                <span class="text-xs text-orange-700 font-semibold">Live Reactive</span>
              </div>

              <!-- Starting Location -->
              <div class="space-y-1">
                <label class="text-xs font-bold text-stone-600 uppercase">Starting City</label>
                <input type="text" id="planner-start-location" value="${state.startingLocation}" class="w-full px-3 py-2.5 text-sm rounded-xl border border-stone-300 focus:ring-2 focus:ring-orange-500 outline-none" />
              </div>

              <!-- Dates & Duration -->
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                  <label class="text-xs font-bold text-stone-600 uppercase">Start Date</label>
                  <input type="date" id="planner-start-date" value="${state.departureDate}" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 focus:ring-2 focus:ring-orange-500 outline-none" />
                </div>
                <div class="space-y-1">
                  <label class="text-xs font-bold text-stone-600 uppercase">Duration</label>
                  <select id="planner-duration" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white">
                    <option value="6" ${state.tripDurationDays === 6 ? 'selected' : ''}>6 Days (Do Dham)</option>
                    <option value="8" ${state.tripDurationDays === 8 ? 'selected' : ''}>8 Days (Express)</option>
                    <option value="10" ${state.tripDurationDays === 10 ? 'selected' : ''}>10 Days (Recommended)</option>
                    <option value="12" ${state.tripDurationDays === 12 ? 'selected' : ''}>12 Days (Relaxed)</option>
                  </select>
                </div>
              </div>

              <!-- Travellers & Type -->
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                  <label class="text-xs font-bold text-stone-600 uppercase">Travellers</label>
                  <input type="number" id="planner-travellers-count" min="1" max="25" value="${state.travellerCount}" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300" />
                </div>
                <div class="space-y-1">
                  <label class="text-xs font-bold text-stone-600 uppercase">Group Type</label>
                  <select id="planner-traveller-type" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white">
                    <option ${state.travellerType === 'Solo' ? 'selected' : ''}>Solo</option>
                    <option ${state.travellerType === 'Couple' ? 'selected' : ''}>Couple</option>
                    <option ${state.travellerType === 'Family' ? 'selected' : ''}>Family</option>
                    <option ${state.travellerType === 'Family with Children' ? 'selected' : ''}>Family with Children</option>
                    <option ${state.travellerType === 'Family with Elderly' ? 'selected' : ''}>Family with Elderly</option>
                    <option ${state.travellerType === 'Senior Travellers' ? 'selected' : ''}>Senior Travellers</option>
                    <option ${state.travellerType === 'Adventure Group' ? 'selected' : ''}>Adventure Group</option>
                  </select>
                </div>
              </div>

              <!-- Outbound Transport -->
              <div class="space-y-1">
                <label class="text-xs font-bold text-stone-600 uppercase">Outbound Transit</label>
                <select id="planner-outbound" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white">
                  <option value="flight" ${state.outboundTransport === 'flight' ? 'selected' : ''}>✈️ Flight (to Dehradun Jolly Grant)</option>
                  <option value="train" ${state.outboundTransport === 'train' ? 'selected' : ''}>🚆 Train (to Haridwar / Rishikesh)</option>
                  <option value="bus" ${state.outboundTransport === 'bus' ? 'selected' : ''}>🚌 Volvo / State Bus</option>
                  <option value="cab" ${state.outboundTransport === 'cab' ? 'selected' : ''}>🚕 Private Cab / Taxi</option>
                  <option value="car" ${state.outboundTransport === 'car' ? 'selected' : ''}>🚗 Private Car</option>
                  <option value="own" ${state.outboundTransport === 'own' ? 'selected' : ''}>🛣️ Own Vehicle</option>
                </select>
              </div>

              <!-- Internal Mountain Transport -->
              <div class="space-y-1">
                <label class="text-xs font-bold text-stone-600 uppercase">Internal Circuit Transit</label>
                <select id="planner-internal" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white">
                  <option value="cab" ${state.internalTransport === 'cab' ? 'selected' : ''}>🚗 Dedicated Private Cab</option>
                  <option value="helicopter" ${state.internalTransport === 'helicopter' ? 'selected' : ''}>🚁 Helicopter (Phata/Guptkashi) + Cab</option>
                  <option value="shared_taxi" ${state.internalTransport === 'shared_taxi' ? 'selected' : ''}>🚕 Shared Taxi / Maxx</option>
                  <option value="bus" ${state.internalTransport === 'bus' ? 'selected' : ''}>🚌 Mountain State Bus</option>
                  <option value="trek" ${state.internalTransport === 'trek' ? 'selected' : ''}>🚶 High Trek Support</option>
                  <option value="palki" ${state.internalTransport === 'palki' ? 'selected' : ''}>🪑 Palki (Doli) for Treks</option>
                </select>
              </div>

              <!-- Mobility & Walking -->
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                  <label class="text-xs font-bold text-stone-600 uppercase">Walking Level</label>
                  <select id="planner-walking" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white">
                    <option value="low" ${state.walking === 'low' ? 'selected' : ''}>Low (< 3 km)</option>
                    <option value="moderate" ${state.walking === 'moderate' ? 'selected' : ''}>Moderate (3-8 km)</option>
                    <option value="high" ${state.walking === 'high' ? 'selected' : ''}>High (Trekker)</option>
                  </select>
                </div>
                <div class="space-y-1">
                  <label class="text-xs font-bold text-stone-600 uppercase">Mobility Need</label>
                  <select id="planner-mobility" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white">
                    <option value="none" ${state.mobility === 'none' ? 'selected' : ''}>None (Self Walk)</option>
                    <option value="palki" ${state.mobility === 'palki' ? 'selected' : ''}>🪑 Palki (Doli)</option>
                    <option value="pony" ${state.mobility === 'pony' ? 'selected' : ''}>🐴 Pony / Mule</option>
                    <option value="wheelchair" ${state.mobility === 'wheelchair' ? 'selected' : ''}>Wheelchair Ramp</option>
                  </select>
                </div>
              </div>

              <!-- Pace & Rest -->
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1">
                  <label class="text-xs font-bold text-stone-600 uppercase">Travel Pace</label>
                  <select id="planner-pace" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white">
                    <option value="relaxed" ${state.travelPace === 'relaxed' ? 'selected' : ''}>Relaxed (Short drives)</option>
                    <option value="standard" ${state.travelPace === 'standard' ? 'selected' : ''}>Standard</option>
                    <option value="fast" ${state.travelPace === 'fast' ? 'selected' : ''}>Fast (Direct)</option>
                  </select>
                </div>
                <div class="space-y-1">
                  <label class="text-xs font-bold text-stone-600 uppercase">Rest Level</label>
                  <select id="planner-rest" class="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white">
                    <option value="more_rest" ${state.restPreference === 'more_rest' ? 'selected' : ''}>More Rest Days</option>
                    <option value="balanced" ${state.restPreference === 'balanced' ? 'selected' : ''}>Balanced</option>
                    <option value="minimal" ${state.restPreference === 'minimal' ? 'selected' : ''}>Minimal Rest</option>
                  </select>
                </div>
              </div>

              <!-- Budget Level -->
              <div class="space-y-1">
                <label class="text-xs font-bold text-stone-600 uppercase">Budget Tier</label>
                <div class="grid grid-cols-3 gap-2" id="planner-budget-buttons">
                  <button data-budget="economy" class="py-2 text-xs font-semibold rounded-xl border ${state.budgetTier === 'economy' ? 'bg-orange-50 border-orange-500 text-orange-800' : 'border-stone-200 text-stone-600'}">Economy</button>
                  <button data-budget="moderate" class="py-2 text-xs font-semibold rounded-xl border ${state.budgetTier === 'moderate' ? 'bg-orange-50 border-orange-500 text-orange-800' : 'border-stone-200 text-stone-600'}">Moderate</button>
                  <button data-budget="premium" class="py-2 text-xs font-semibold rounded-xl border ${state.budgetTier === 'premium' ? 'bg-orange-50 border-orange-500 text-orange-800' : 'border-stone-200 text-stone-600'}">Premium</button>
                </div>
              </div>

              <!-- Recalculate CTA -->
              <button id="planner-recalculate-btn" class="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md shadow-orange-600/20 transition-all flex items-center justify-center gap-2">
                <span>🔄 Recalculate with AI</span>
              </button>

            </div>

            <!-- Dynamic Estimated Budget Summary Card -->
            <div class="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
              <div class="flex justify-between items-center border-b border-stone-100 pb-3">
                <h3 class="font-serif font-bold text-stone-900 text-base">Estimated Yatra Budget</h3>
                <span class="text-[10px] uppercase font-bold text-stone-500 tracking-wider">Sample Estimate</span>
              </div>

              <div class="space-y-2">
                <div class="flex justify-between items-baseline">
                  <span class="text-xs text-stone-600">Total Group Cost:</span>
                  <span class="text-xl font-serif font-bold text-stone-900">₹${budgetData.grandTotal.toLocaleString('en-IN')}</span>
                </div>
                <div class="flex justify-between text-xs text-stone-500">
                  <span>Per Person:</span>
                  <span class="font-semibold text-stone-800">₹${budgetData.perPerson.toLocaleString('en-IN')}</span>
                </div>
                <div class="flex justify-between text-xs text-stone-500">
                  <span>Per Person / Day:</span>
                  <span class="font-semibold text-stone-800">₹${budgetData.perPersonPerDay.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div class="bg-stone-50 rounded-xl p-3 text-xs space-y-1.5 border border-stone-100 text-stone-600">
                <div class="flex justify-between"><span>Outbound Transit:</span><span>₹${budgetData.breakdown.outboundTransport.toLocaleString('en-IN')}</span></div>
                <div class="flex justify-between"><span>Mountain Circuit Cab/Heli:</span><span>₹${budgetData.breakdown.internalTransport.toLocaleString('en-IN')}</span></div>
                <div class="flex justify-between"><span>Stay (${budgetData.meta.rooms} Rooms, ${state.tripDurationDays - 1} Nights):</span><span>₹${budgetData.breakdown.accommodation.toLocaleString('en-IN')}</span></div>
                <div class="flex justify-between"><span>Food & Prasad:</span><span>₹${budgetData.breakdown.foodAndPrasad.toLocaleString('en-IN')}</span></div>
                <div class="flex justify-between"><span>Puja & Special Darshan:</span><span>₹${budgetData.breakdown.pujaAndPermits.toLocaleString('en-IN')}</span></div>
                <div class="flex justify-between text-amber-700 font-medium"><span>Emergency Buffer (12%):</span><span>₹${budgetData.breakdown.emergencyBuffer.toLocaleString('en-IN')}</span></div>
              </div>
              <p class="text-[10px] text-stone-500 italic">${budgetData.meta.disclaimer}</p>
            </div>

          </div>

          <!-- Right Column: AI Generated Itinerary, Conflict Engine & Route Timeline (8 cols) -->
          <div class="lg:col-span-8 space-y-6">
            
            <!-- 4 AI Route Mode Switcher Tabs -->
            <div class="bg-white rounded-2xl p-2 border border-stone-200 shadow-sm flex flex-wrap gap-2" id="ai-route-strategy-tabs">
              <button data-strategy="ai_recommended" class="flex-1 min-w-[140px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${state.activeRouteStrategy === 'ai_recommended' ? 'bg-orange-600 text-white shadow-sm' : 'bg-stone-50 text-stone-700 hover:bg-stone-100'}">
                <span>🌟</span> AI Recommended
              </button>
              <button data-strategy="fastest" class="flex-1 min-w-[140px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${state.activeRouteStrategy === 'fastest' ? 'bg-orange-600 text-white shadow-sm' : 'bg-stone-50 text-stone-700 hover:bg-stone-100'}">
                <span>⚡</span> Fastest Route
              </button>
              <button data-strategy="comfortable" class="flex-1 min-w-[140px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${state.activeRouteStrategy === 'comfortable' ? 'bg-orange-600 text-white shadow-sm' : 'bg-stone-50 text-stone-700 hover:bg-stone-100'}">
                <span>🛋️</span> Comfortable Pace
              </button>
              <button data-strategy="budget" class="flex-1 min-w-[140px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${state.activeRouteStrategy === 'budget' ? 'bg-orange-600 text-white shadow-sm' : 'bg-stone-50 text-stone-700 hover:bg-stone-100'}">
                <span>💰</span> Economical / Budget
              </button>
            </div>

            <!-- Route Visual Summary Card -->
            <div class="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <div>
                  <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">${itineraryData.routeLabel}</span>
                  <h3 class="text-lg font-serif font-bold text-stone-900">${state.startingLocation} &rarr; Haridwar &rarr; 4 Dhams &rarr; Return</h3>
                </div>
                <div class="flex items-center gap-3 text-xs font-mono text-stone-600">
                  <span class="px-2.5 py-1 bg-stone-100 rounded-lg">🛣️ ${itineraryData.totalKm} km</span>
                  <span class="px-2.5 py-1 bg-stone-100 rounded-lg">⏱️ ${state.tripDurationDays} Days</span>
                </div>
              </div>

              <!-- Interactive Visual Route Steps -->
              <div class="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-xs">
                <div class="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <div class="text-[10px] text-stone-400 font-bold">START</div>
                  <div class="font-bold text-stone-800 truncate">${state.startingLocation}</div>
                  <div class="text-[10px] text-stone-500">Day 1</div>
                </div>
                <div class="p-2.5 rounded-xl bg-orange-50 border border-orange-200">
                  <div class="text-[10px] text-orange-600 font-bold">DHAM 1</div>
                  <div class="font-bold text-stone-900">Yamunotri</div>
                  <div class="text-[10px] text-stone-500">3,293 m</div>
                </div>
                <div class="p-2.5 rounded-xl bg-orange-50 border border-orange-200">
                  <div class="text-[10px] text-orange-600 font-bold">DHAM 2</div>
                  <div class="font-bold text-stone-900">Gangotri</div>
                  <div class="text-[10px] text-stone-500">3,100 m</div>
                </div>
                <div class="p-2.5 rounded-xl bg-orange-50 border border-orange-200">
                  <div class="text-[10px] text-orange-600 font-bold">DHAM 3</div>
                  <div class="font-bold text-stone-900">Kedarnath</div>
                  <div class="text-[10px] text-stone-500">3,583 m</div>
                </div>
                <div class="p-2.5 rounded-xl bg-orange-50 border border-orange-200">
                  <div class="text-[10px] text-orange-600 font-bold">DHAM 4</div>
                  <div class="font-bold text-stone-900">Badrinath</div>
                  <div class="text-[10px] text-stone-500">3,300 m</div>
                </div>
                <div class="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <div class="text-[10px] text-stone-400 font-bold">RETURN</div>
                  <div class="font-bold text-stone-800 truncate">${state.startingLocation}</div>
                  <div class="text-[10px] text-stone-500">Day ${state.tripDurationDays}</div>
                </div>
              </div>
            </div>

            <!-- Dynamic AI Conflict & Suggestion Notification Banners -->
            ${itineraryData.allConflicts.length > 0 ? `
              <div class="space-y-3">
                ${itineraryData.allConflicts.map(c => `
                  <div class="p-4 rounded-2xl border ${c.severity === 'critical' ? 'bg-rose-50 border-rose-300 text-rose-950' : 'bg-amber-50 border-amber-300 text-amber-950'} shadow-sm space-y-2">
                    <div class="flex items-start justify-between gap-3">
                      <div>
                        <div class="font-bold text-sm flex items-center gap-1.5">
                          <span>${c.title}</span>
                        </div>
                        <p class="text-xs mt-1 leading-relaxed">${c.description}</p>
                      </div>
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase ${c.severity === 'critical' ? 'bg-rose-200 text-rose-900' : 'bg-amber-200 text-amber-900'}">${c.severity}</span>
                    </div>
                    <div class="pt-2 border-t ${c.severity === 'critical' ? 'border-rose-200' : 'border-amber-200'} flex flex-wrap items-center justify-between gap-2">
                      <div class="text-xs font-medium ${c.severity === 'critical' ? 'text-rose-900' : 'text-amber-900'}">
                        <strong>💡 AI Recommendation:</strong> ${c.suggestedFix}
                      </div>
                      <button id="apply-ai-fix-btn" class="px-3 py-1 rounded-lg ${c.severity === 'critical' ? 'bg-rose-700 hover:bg-rose-800' : 'bg-amber-700 hover:bg-amber-800'} text-white text-xs font-bold transition-colors">
                        Apply AI Fix &rarr;
                      </button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between text-xs">
                <div class="flex items-center gap-2">
                  <span class="text-base">🟢</span>
                  <span class="font-semibold">All Temple Schedules & Aarti Timings Harmonized! No schedule conflicts detected.</span>
                </div>
                <span class="text-[11px] text-emerald-700 font-medium">Safe Mountain Pacing</span>
              </div>
            `}

            <!-- Day-by-Day Timeline Itinerary -->
            <div class="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-6">
              <div class="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
                <div>
                  <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Day-by-Day Schedule</span>
                  <h3 class="text-xl font-serif font-bold text-stone-900">Customized Yatra Itinerary</h3>
                </div>
                <div class="text-xs text-stone-500">
                  <span>Pace: <strong>${state.travelPace}</strong></span> • 
                  <span>Transit: <strong>${state.internalTransport.toUpperCase()}</strong></span>
                </div>
              </div>

              <!-- Itinerary Days List -->
              <div class="space-y-4" id="itinerary-days-container">
                ${itineraryData.days.map(day => `
                  <div class="rounded-2xl border ${day.hasConflict ? 'border-rose-300 bg-rose-50/20' : 'border-stone-200 bg-stone-50/50'} p-5 space-y-4 hover:border-orange-300 transition-all">
                    
                    <!-- Day Header -->
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-xl bg-orange-600 text-white font-serif font-bold flex items-center justify-center text-sm shadow-sm">
                          ${day.dayNumber}
                        </span>
                        <div>
                          <h4 class="font-serif font-bold text-stone-900 text-base">${day.title}</h4>
                          <div class="text-xs text-stone-500 flex items-center gap-2">
                            <span>📅 ${day.dateStr}</span>
                            <span>•</span>
                            <span>📍 ${day.routeSnippet}</span>
                          </div>
                        </div>
                      </div>

                      <div class="flex items-center gap-2">
                        <span class="text-xs font-mono px-2.5 py-1 rounded-lg bg-stone-200/80 text-stone-700">
                          ${day.distanceKm} km (~ ${day.travelTimeHours} hrs)
                        </span>
                        <span class="text-xs px-2.5 py-1 rounded-lg font-semibold ${day.safetyBadge.color}">
                          ${day.safetyBadge.label}
                        </span>
                      </div>
                    </div>

                    <!-- Day Activities Grid -->
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      
                      <!-- Morning Transit -->
                      <div class="p-3 rounded-xl bg-white border border-stone-200 space-y-1">
                        <div class="text-[10px] font-bold text-stone-400 uppercase flex justify-between">
                          <span>Morning Transit</span>
                          <span>${day.departureTime}</span>
                        </div>
                        <div class="font-semibold text-stone-800">${day.morningActivity}</div>
                        <div class="text-[11px] text-stone-500">${day.transportModeDesc}</div>
                      </div>

                      <!-- Temple Darshan & Aarti -->
                      <div class="p-3 rounded-xl bg-white border border-stone-200 space-y-1">
                        <div class="text-[10px] font-bold text-orange-700 uppercase flex justify-between">
                          <span>Darshan & Aarti</span>
                          <span>${day.expectedArrival}</span>
                        </div>
                        <div class="font-semibold text-stone-900">${day.darshanActivity}</div>
                        <div class="text-[11px] font-medium text-orange-800">${day.aartiActivity}</div>
                      </div>

                      <!-- Overnight Stay & Rest -->
                      <div class="p-3 rounded-xl bg-white border border-stone-200 space-y-1">
                        <div class="text-[10px] font-bold text-stone-400 uppercase flex justify-between">
                          <span>Overnight Halt</span>
                          <span>${day.overnightHalt}</span>
                        </div>
                        <div class="font-semibold text-stone-800">${day.stayCategory}</div>
                        <div class="text-[11px] text-stone-500">${day.restNotes}</div>
                      </div>

                    </div>

                    <!-- Day AI Contextual Note -->
                    ${day.aiSuggestion ? `
                      <div class="bg-amber-50/80 rounded-xl p-2.5 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
                        <span class="text-sm">💡</span>
                        <span><strong>AI Tip:</strong> ${day.aiSuggestion}</span>
                      </div>
                    ` : ''}

                  </div>
                `).join('')}
              </div>

            </div>

            <!-- Events & Aarti Calendar Section -->
            <div class="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                <div>
                  <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Divine Ceremonies</span>
                  <h3 class="text-lg font-serif font-bold text-stone-900">Events & Aarti Schedule</h3>
                </div>
                <div class="flex gap-1 bg-stone-100 p-1 rounded-xl text-xs" id="events-filter-pills">
                  <button data-evfilter="during_trip" class="px-2.5 py-1 rounded-lg ${state.eventFilter === 'during_trip' ? 'bg-white font-bold text-orange-800 shadow-sm' : 'text-stone-600'}">During Trip</button>
                  <button data-evfilter="today" class="px-2.5 py-1 rounded-lg ${state.eventFilter === 'today' ? 'bg-white font-bold text-orange-800 shadow-sm' : 'text-stone-600'}">Today</button>
                  <button data-evfilter="all" class="px-2.5 py-1 rounded-lg ${state.eventFilter === 'all' ? 'bg-white font-bold text-orange-800 shadow-sm' : 'text-stone-600'}">All Season</button>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${sacredEventsCalendar.slice(0, 4).map(ev => `
                  <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
                    <div class="flex justify-between items-start">
                      <div>
                        <span class="text-[10px] font-bold text-orange-700 uppercase">${ev.temple}</span>
                        <h4 class="font-serif font-bold text-stone-900 text-sm">${ev.title}</h4>
                      </div>
                      <span class="px-2 py-0.5 rounded bg-orange-100 text-orange-900 text-[10px] font-bold">${ev.time}</span>
                    </div>
                    <p class="text-stone-600 line-clamp-2">${ev.description}</p>
                    <div class="pt-1 text-[11px] text-amber-900 font-medium">
                      <strong>Impact:</strong> ${ev.routeImpact}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

          </div>

        </div>
      </section>
    `;

    attachPlannerEvents(container, app, state, render);
  }

  render();
}

function generateItineraryPlan(state) {
  const days = [];
  const allConflicts = [];
  const baseDate = new Date(state.departureDate);

  function getDateStr(dayOffset) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + dayOffset);
    return d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  // Determine transit descriptors
  const outboundDesc = state.outboundTransport === 'flight' ? 'Flight to Dehradun + Cab' :
                       state.outboundTransport === 'train' ? 'AC Express Train to Haridwar' :
                       state.outboundTransport === 'bus' ? 'Volvo Deluxe Bus' : 'Private Highway Car';

  const internalDesc = state.internalTransport === 'helicopter' ? 'Helicopter Shuttle + Private Cab' :
                       state.internalTransport === 'palki' ? 'Palki (Doli) + Dedicated Cab' :
                       state.internalTransport === 'shared_taxi' ? 'Shared Mountain Sumo/Maxx' :
                       state.internalTransport === 'bus' ? 'State UTC Mountain Bus' : 'Dedicated Private Cab';

  // Total KM based on strategy
  let totalKm = 1140;
  if (state.activeRouteStrategy === 'fastest') totalKm = 980;
  if (state.activeRouteStrategy === 'comfortable') totalKm = 1220;

  // Build Day 1: Starting City to Gateway (Haridwar / Barkot)
  const day1Arrival = state.simulateLateArrival ? '07:15 PM' : (state.travelPace === 'relaxed' ? '04:30 PM' : '05:30 PM');
  const day1Segment = {
    dayNumber: 1,
    dateStr: getDateStr(0),
    title: 'Arrival at Gateway & Scenic Ascent',
    routeSnippet: `${state.startingLocation} &rarr; Haridwar &rarr; Barkot`,
    distanceKm: 215,
    travelTimeHours: 6.5,
    departureTime: '06:00 AM',
    fromLocation: state.startingLocation,
    toLocation: 'Barkot Base Camp',
    expectedArrival: day1Arrival,
    morningActivity: `Depart from ${state.startingLocation} via ${outboundDesc}`,
    transportModeDesc: outboundDesc,
    darshanActivity: 'Evening Ganga Aarti at Har Ki Pauri / Barkot valley halt',
    aartiActivity: 'Har Ki Pauri Sandhya Aarti (06:45 PM)',
    overnightHalt: 'Barkot (1,220 m)',
    stayCategory: state.budgetTier === 'premium' ? 'Himalayan Luxury Camp' : 'GMVN Tourist Rest House',
    restNotes: 'Acclimatization halt before Yamunotri climb',
    safetyBadge: { label: '🟢 Safe Highway', color: 'bg-emerald-100 text-emerald-800' },
    aiSuggestion: 'Acclimatize in Barkot; drink plenty of warm water before ascending to 3,200m.'
  };
  days.push(day1Segment);

  // Day 2: Yamunotri Dham Visit
  const day2TrekMode = state.mobility === 'palki' ? 'Palki' : (state.mobility === 'pony' ? 'Pony' : 'Trek');
  const day2Segment = {
    dayNumber: 2,
    dateStr: getDateStr(1),
    title: 'Yamunotri Dham Darshan & Holy Thermal Dip',
    routeSnippet: 'Barkot &rarr; Janki Chatti &rarr; Yamunotri &rarr; Barkot',
    distanceKm: 90,
    travelTimeHours: 5.5,
    trekDistanceKm: 6,
    departureTime: '06:30 AM',
    fromLocation: 'Barkot',
    toLocation: 'Yamunotri Dham',
    expectedArrival: '11:00 AM',
    templeVisit: true,
    eveningAartiTime: '06:30 PM',
    afternoonBreak: { start: '12:30 PM', end: '02:00 PM' },
    selectedTransport: state.internalTransport === 'trek' ? 'Trek' : day2TrekMode,
    morningActivity: `Barkot to Janki Chatti drive (45 km) + 6 km ${day2TrekMode}`,
    transportModeDesc: `${day2TrekMode} from Janki Chatti`,
    darshanActivity: 'Surya Kund holy dip, Divya Shila puja & Sanctum Darshan',
    aartiActivity: 'Mangal Aarti (06:30 AM) & Midday Prasad (12:00 PM)',
    overnightHalt: 'Barkot / Kharsali',
    stayCategory: 'Barkot Valley Resort / Ashram',
    restNotes: 'Rest tired muscles after 12 km round-trip mountain path',
    safetyBadge: { label: '🟡 Steep Incline', color: 'bg-amber-100 text-amber-800' },
    aiSuggestion: state.walking === 'low' ? 'Low walking selected: Pre-book registered government Palki at Janki Chatti checkpost.' : 'Carry a sturdy trekking pole and rain poncho.'
  };
  const d2Eval = evaluateScheduleConflicts(day2Segment, state);
  day2Segment.hasConflict = d2Eval.hasCriticalConflict || d2Eval.hasWarning;
  if (d2Eval.conflicts.length > 0) allConflicts.push(...d2Eval.conflicts);
  days.push(day2Segment);

  // Day 3: Barkot to Uttarkashi
  days.push({
    dayNumber: 3,
    dateStr: getDateStr(2),
    title: 'Transfer to Holy Uttarkashi & Kashi Vishwanath Darshan',
    routeSnippet: 'Barkot &rarr; Dharasu &rarr; Uttarkashi',
    distanceKm: 100,
    travelTimeHours: 4,
    departureTime: '08:30 AM',
    expectedArrival: '01:30 PM',
    morningActivity: 'Scenic valley drive along Bhagirathi gorge',
    transportModeDesc: internalDesc,
    darshanActivity: 'Historic Kashi Vishwanath & Shakti Temple Uttarkashi',
    aartiActivity: 'Evening Ganga Aarti at Manikarnika Ghat Uttarkashi',
    overnightHalt: 'Uttarkashi / Harshil',
    stayCategory: 'Riverside Heritage Lodge',
    restNotes: 'Relaxed afternoon to recharge energy for Gangotri',
    safetyBadge: { label: '🟢 Good Road', color: 'bg-emerald-100 text-emerald-800' },
    aiSuggestion: 'Visit the Nehru Institute of Mountaineering (NIM) & local apple orchards.'
  });

  // Day 4: Gangotri Dham Darshan
  const day4Arrival = state.simulateAfternoonClosure ? '02:15 PM' : '10:30 AM';
  const day4Segment = {
    dayNumber: 4,
    dateStr: getDateStr(3),
    title: 'Gangotri Dham Darshan & Bhagirathi Ghats',
    routeSnippet: 'Uttarkashi &rarr; Harshil &rarr; Gangotri &rarr; Uttarkashi',
    distanceKm: 195,
    travelTimeHours: 6,
    departureTime: '06:00 AM',
    fromLocation: 'Uttarkashi',
    toLocation: 'Gangotri Dham',
    expectedArrival: day4Arrival,
    templeVisit: true,
    eveningAartiTime: '07:00 PM',
    afternoonBreak: { start: '01:30 PM', end: '03:00 PM' },
    suggestedHalt: 'Harshil Valley Riverside Rest Stop',
    morningActivity: 'Drive through magnificent Harshil pine cedar valleys (NH-108)',
    transportModeDesc: internalDesc,
    darshanActivity: 'Goddess Ganga Sanctum Darshan & Bhagirath Shila rituals',
    aartiActivity: 'Ganga Sandhya Aarti on holy Bhagirathi Ghats (07:00 PM)',
    overnightHalt: 'Uttarkashi / Harshil',
    stayCategory: 'GMVN Harshil / Uttarkashi Hotel',
    restNotes: 'Comfortable road access with zero steep walking',
    safetyBadge: { label: '🟢 Motorable Road', color: 'bg-emerald-100 text-emerald-800' },
    aiSuggestion: 'Road accessible right up to the temple gate. Ideal for senior devotees.'
  };
  const d4Eval = evaluateScheduleConflicts(day4Segment, state);
  day4Segment.hasConflict = d4Eval.hasCriticalConflict || d4Eval.hasWarning;
  if (d4Eval.conflicts.length > 0) allConflicts.push(...d4Eval.conflicts);
  days.push(day4Segment);

  // Day 5: Uttarkashi to Guptkashi / Sonprayag
  const day5DriveHours = state.activeRouteStrategy === 'budget' ? 8.5 : 7.0;
  const day5Segment = {
    dayNumber: 5,
    dateStr: getDateStr(4),
    title: 'Cross-Mountain Scenic Traverse to Guptkashi',
    routeSnippet: 'Uttarkashi &rarr; Tehri Lake &rarr; Rudraprayag &rarr; Guptkashi',
    distanceKm: 220,
    travelTimeHours: day5DriveHours,
    departureTime: '06:30 AM',
    fromLocation: 'Uttarkashi',
    toLocation: 'Guptkashi Base Camp',
    expectedArrival: '03:30 PM',
    morningActivity: 'Drive via picturesque Tehri Dam reservoir & Mandakini Valley',
    transportModeDesc: internalDesc,
    darshanActivity: 'Ardhanareshwar Temple & Kashi Vishwanath Guptkashi',
    aartiActivity: 'Guptkashi Evening Shringar Aarti (06:45 PM)',
    overnightHalt: 'Guptkashi / Phata (1,319 m)',
    stayCategory: 'Mountain Resort / Helipad Camp',
    restNotes: 'Rest early to prepare for dawn Kedarnath departure',
    safetyBadge: { label: day5DriveHours > 8 ? '🟡 Long Mountain Drive' : '🟢 Safe Sector', color: day5DriveHours > 8 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800' },
    aiSuggestion: 'Biometric registration verification checkpoint at Sonprayag.'
  };
  const d5Eval = evaluateScheduleConflicts(day5Segment, state);
  day5Segment.hasConflict = d5Eval.hasCriticalConflict || d5Eval.hasWarning;
  if (d5Eval.conflicts.length > 0) allConflicts.push(...d5Eval.conflicts);
  days.push(day5Segment);

  // Day 6: Kedarnath Jyotirlinga (Heli or 16km Trek)
  const isHeli = state.internalTransport === 'helicopter';
  const day6Arrival = state.simulateLateArrival ? '07:15 PM' : (isHeli ? '09:30 AM' : '03:30 PM');
  const day6Dep = state.simulateLateArrival ? '10:30 AM' : '05:30 AM';
  const day6Segment = {
    dayNumber: 6,
    dateStr: getDateStr(5),
    title: 'Shri Kedarnath Jyotirlinga Darshan & Maha Aarti',
    routeSnippet: isHeli ? 'Phata Helipad &rarr; Kedarnath Top (8 mins)' : 'Sonprayag &rarr; Gaurikund &rarr; Kedarnath (16 km)',
    distanceKm: isHeli ? 25 : 32,
    travelTimeHours: isHeli ? 1.5 : 7.5,
    trekDistanceKm: isHeli ? 0 : 16,
    departureTime: day6Dep,
    fromLocation: 'Guptkashi / Gaurikund',
    toLocation: 'Kedarnath Top Shrine',
    expectedArrival: day6Arrival,
    templeVisit: true,
    eveningAartiTime: '06:30 PM',
    afternoonBreak: { start: '03:00 PM', end: '05:00 PM' },
    selectedTransport: isHeli ? 'Helicopter' : (state.mobility === 'palki' ? 'Palki' : 'Trek'),
    morningActivity: isHeli ? '8-minute thrilling helicopter ascent to Kedarnath Helipad' : 'Dawn mountain ascent from Gaurikund via Jungle Chatti & Lincholi',
    transportModeDesc: isHeli ? 'UCADA Helicopter Shuttle' : 'Mountain Trek / Pony / Palki',
    darshanActivity: 'Swayambhu Jyotirlinga Sparsh Darshan & Bhairavnath Shrine',
    aartiActivity: 'Maha Sandhya Shiva Aarti in temple courtyard (06:30 PM)',
    overnightHalt: 'Kedarnath Top Camp (3,583 m)',
    stayCategory: 'GMVN Tented Colony / Temple Cottage',
    restNotes: 'Heavy thermals essential; night temp drops below 0°C',
    safetyBadge: { label: '🔴 Extreme Altitude (3,583 m)', color: 'bg-rose-100 text-rose-800' },
    aiSuggestion: 'Extreme cold and low oxygen. Avoid strenuous rushing. Stay hydrated.'
  };
  const d6Eval = evaluateScheduleConflicts(day6Segment, state);
  day6Segment.hasConflict = d6Eval.hasCriticalConflict || d6Eval.hasWarning;
  if (d6Eval.conflicts.length > 0) allConflicts.push(...d6Eval.conflicts);
  days.push(day6Segment);

  // Day 7: Kedarnath descent to Pipalkoti / Chopta
  days.push({
    dayNumber: 7,
    dateStr: getDateStr(6),
    title: 'Morning Kedar Darshan & Descent to Pipalkoti',
    routeSnippet: 'Kedarnath &rarr; Gaurikund &rarr; Chopta &rarr; Pipalkoti',
    distanceKm: 140,
    travelTimeHours: 6.5,
    departureTime: '06:00 AM',
    expectedArrival: '04:00 PM',
    morningActivity: 'Mangal Aarti & sunrise view over Kedar Peak, then descent',
    transportModeDesc: internalDesc,
    darshanActivity: 'Scenic Chopta Tungnath meadows (Mini Switzerland of India)',
    aartiActivity: 'Alaknanda Evening Aarti at Karnaprayag',
    overnightHalt: 'Pipalkoti / Joshimath (1,890 m)',
    stayCategory: 'Comfortable Mountain Hotel',
    restNotes: 'Comfortable lower altitude overnight stay for deep sleep',
    safetyBadge: { label: '🟢 Stable Altitude', color: 'bg-emerald-100 text-emerald-800' },
    aiSuggestion: 'Enjoy local Garhwali Mandua rotis and pahadi dal at Pipalkoti.'
  });

  // Day 8: Badrinath Dham & Mana Village
  const day8Segment = {
    dayNumber: 8,
    dateStr: getDateStr(7),
    title: 'Shri Badrinath Dham Darshan & Mana (Last Indian Village)',
    routeSnippet: 'Pipalkoti &rarr; Joshimath &rarr; Badrinath &rarr; Mana',
    distanceKm: 80,
    travelTimeHours: 3.5,
    departureTime: '06:30 AM',
    fromLocation: 'Pipalkoti',
    toLocation: 'Badrinath Dham',
    expectedArrival: '10:30 AM',
    templeVisit: true,
    eveningAartiTime: '06:45 PM',
    afternoonBreak: { start: '01:00 PM', end: '04:00 PM' },
    suggestedHalt: 'Joshimath / Pandukeshwar',
    morningActivity: 'Drive via Joshimath & Govindghat along Alaknanda (NH-58)',
    transportModeDesc: internalDesc,
    darshanActivity: 'Badri Vishal Darshan, Tapt Kund holy bath & Brahma Kapal rituals',
    aartiActivity: 'Geet Govind & Shayan Aarti (06:45 PM)',
    overnightHalt: 'Badrinath Dham (3,300 m)',
    stayCategory: 'Badrinath Temple Trust Guesthouse / Hotel',
    restNotes: 'Visit Mana Village (Vyas Gufa, Ganesh Gufa & Bhim Pul)',
    safetyBadge: { label: '🟡 Mountain Ghats (NH-58)', color: 'bg-amber-100 text-amber-800' },
    aiSuggestion: 'Visit Mana Village, only 3 km from Badrinath, before 04:00 PM.'
  };
  const d8Eval = evaluateScheduleConflicts(day8Segment, state);
  day8Segment.hasConflict = d8Eval.hasCriticalConflict || d8Eval.hasWarning;
  if (d8Eval.conflicts.length > 0) allConflicts.push(...d8Eval.conflicts);
  days.push(day8Segment);

  // Day 9: Badrinath to Rishikesh / Haridwar
  days.push({
    dayNumber: 9,
    dateStr: getDateStr(8),
    title: 'Panch Prayag Return Journey to Holy Rishikesh',
    routeSnippet: 'Badrinath &rarr; Devprayag &rarr; Rishikesh',
    distanceKm: 290,
    travelTimeHours: 8,
    departureTime: '06:00 AM',
    expectedArrival: '04:30 PM',
    morningActivity: 'Descend along the sacred Panch Prayags (confluences)',
    transportModeDesc: internalDesc,
    darshanActivity: 'Magnificent confluence of Bhagirathi & Alaknanda at Devprayag',
    aartiActivity: 'Ganga Aarti at Triveni Ghat / Parmarth Niketan (06:30 PM)',
    overnightHalt: 'Rishikesh / Haridwar',
    stayCategory: 'Ganga View Ashram / Hotel',
    restNotes: 'Soothing spiritual relaxation by holy Mother Ganga',
    safetyBadge: { label: '🟢 Broad Highway', color: 'bg-emerald-100 text-emerald-800' },
    aiSuggestion: 'Watch the divine Ganga Aarti at Parmarth Niketan or Triveni Ghat.'
  });

  // Day 10: Return to Starting City
  days.push({
    dayNumber: 10,
    dateStr: getDateStr(9),
    title: 'Homeward Journey with Divine Blessings',
    routeSnippet: `Rishikesh &rarr; Haridwar &rarr; ${state.startingLocation}`,
    distanceKm: 230,
    travelTimeHours: 5,
    departureTime: '09:00 AM',
    expectedArrival: '03:00 PM',
    morningActivity: `Holy dip at Har Ki Pauri and outbound transit via ${outboundDesc}`,
    transportModeDesc: outboundDesc,
    darshanActivity: 'Mansa Devi / Chandi Devi Temple ropeway visit',
    aartiActivity: 'Complete Yatra with sacred Ganga Jal and Char Dham Prasad',
    overnightHalt: state.startingLocation,
    stayCategory: 'Home Sweet Home',
    restNotes: 'Safarnama journey successfully concluded',
    safetyBadge: { label: '🟢 Highway Express', color: 'bg-emerald-100 text-emerald-800' },
    aiSuggestion: 'Store your blessed prasad and Ganga Jal carefully for home puja.'
  });

  let routeLabel = 'AI Optimized Balanced Circuit';
  if (state.activeRouteStrategy === 'fastest') routeLabel = 'Fastest Express Helicopter & Direct Circuit';
  if (state.activeRouteStrategy === 'comfortable') routeLabel = 'Comfortable Pace with Leisure Rest Halts';
  if (state.activeRouteStrategy === 'budget') routeLabel = 'Economical GMVN & State Transit Circuit';

  return {
    days,
    allConflicts,
    totalKm,
    routeLabel
  };
}

function attachPlannerEvents(container, app, state, render) {
  // Preset scenarios (A through J)
  container.querySelectorAll('#scenario-preset-buttons button').forEach(btn => {
    btn.addEventListener('click', () => {
      const scenario = btn.getAttribute('data-scenario');
      
      switch(scenario) {
        case 'A': // Family + Private Car + Moderate Walking + Balanced
          state.travellerType = 'Family with Children';
          state.travellerCount = 4;
          state.outboundTransport = 'car';
          state.internalTransport = 'cab';
          state.walking = 'moderate';
          state.restPreference = 'balanced';
          state.activeRouteStrategy = 'ai_recommended';
          state.simulateLateArrival = false;
          state.simulateAfternoonClosure = false;
          break;

        case 'B': // Elderly + Palki + Low Walking + More Rest
          state.travellerType = 'Senior Travellers';
          state.travellerCount = 2;
          state.outboundTransport = 'train';
          state.internalTransport = 'palki';
          state.mobility = 'palki';
          state.walking = 'low';
          state.travelPace = 'relaxed';
          state.restPreference = 'more_rest';
          state.activeRouteStrategy = 'comfortable';
          state.simulateLateArrival = false;
          state.simulateAfternoonClosure = false;
          break;

        case 'C': // Solo + Train + High Walking + Trek
          state.travellerType = 'Solo';
          state.travellerCount = 1;
          state.outboundTransport = 'train';
          state.internalTransport = 'trek';
          state.walking = 'high';
          state.travelPace = 'fast';
          state.budgetTier = 'economy';
          state.activeRouteStrategy = 'budget';
          state.simulateLateArrival = false;
          state.simulateAfternoonClosure = false;
          break;

        case 'D': // Family + Bus + Comfortable
          state.travellerType = 'Family';
          state.travellerCount = 5;
          state.outboundTransport = 'bus';
          state.internalTransport = 'bus';
          state.travelPace = 'relaxed';
          state.activeRouteStrategy = 'comfortable';
          state.simulateLateArrival = false;
          state.simulateAfternoonClosure = false;
          break;

        case 'E': // Flight + Fastest
          state.outboundTransport = 'flight';
          state.internalTransport = 'helicopter';
          state.travelPace = 'fast';
          state.budgetTier = 'premium';
          state.activeRouteStrategy = 'fastest';
          state.simulateLateArrival = false;
          state.simulateAfternoonClosure = false;
          break;

        case 'F': // Aarti Conflict Demo
          state.simulateLateArrival = true;
          state.simulateAfternoonClosure = false;
          break;

        case 'G': // Darshan Closure Warning
          state.simulateAfternoonClosure = true;
          state.simulateLateArrival = false;
          break;

        case 'H': // Overloaded Travel Day
          state.activeRouteStrategy = 'budget';
          state.travelPace = 'fast';
          break;

        case 'I': // Budget Route
          state.budgetTier = 'economy';
          state.outboundTransport = 'bus';
          state.internalTransport = 'bus';
          state.activeRouteStrategy = 'budget';
          break;

        case 'J': // Premium Route
          state.budgetTier = 'premium';
          state.outboundTransport = 'flight';
          state.internalTransport = 'helicopter';
          state.activeRouteStrategy = 'fastest';
          break;
      }

      render();
    });
  });

  // Strategy tabs
  container.querySelectorAll('#ai-route-strategy-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeRouteStrategy = btn.getAttribute('data-strategy');
      render();
    });
  });

  // Budget buttons
  container.querySelectorAll('#planner-budget-buttons button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.budgetTier = btn.getAttribute('data-budget');
      render();
    });
  });

  // Apply AI Fix button
  container.querySelector('#apply-ai-fix-btn')?.addEventListener('click', () => {
    state.simulateLateArrival = false;
    state.simulateAfternoonClosure = false;
    state.internalTransport = 'helicopter';
    state.mobility = 'palki';
    state.travelPace = 'relaxed';
    render();
    app.showToast('✨ AI Fix Applied: Timings & transit harmonized with temple schedules!');
  });

  // Recalculate CTA
  container.querySelector('#planner-recalculate-btn')?.addEventListener('click', () => {
    // Read current inputs
    state.startingLocation = container.querySelector('#planner-start-location').value;
    state.departureDate = container.querySelector('#planner-start-date').value;
    state.tripDurationDays = parseInt(container.querySelector('#planner-duration').value, 10);
    state.travellerCount = parseInt(container.querySelector('#planner-travellers-count').value, 10);
    state.travellerType = container.querySelector('#planner-traveller-type').value;
    state.outboundTransport = container.querySelector('#planner-outbound').value;
    state.internalTransport = container.querySelector('#planner-internal').value;
    state.walking = container.querySelector('#planner-walking').value;
    state.mobility = container.querySelector('#planner-mobility').value;
    state.travelPace = container.querySelector('#planner-pace').value;
    state.restPreference = container.querySelector('#planner-rest').value;

    render();
    app.showToast('🔄 Itinerary Recalculated with AI Optimization!');
  });

  // Save Itinerary
  container.querySelector('#save-itinerary-top-btn')?.addEventListener('click', () => {
    const itinerary = generateItineraryPlan(state);
    const budget = calculateTripBudget(state);
    
    const saveObj = {
      id: 'itinerary-' + Date.now(),
      title: `Char Dham Yatra (${state.tripDurationDays} Days)`,
      startingLocation: state.startingLocation,
      departureDate: state.departureDate,
      travellers: state.travellerCount,
      travellerType: state.travellerType,
      budgetTier: state.budgetTier,
      totalCost: budget.grandTotal,
      days: itinerary.days
    };

    Storage.saveActiveItinerary(saveObj);
    Storage.saveItineraryToList(saveObj);
    app.showToast('💾 Itinerary saved to My Yatra dashboard!');
  });

  // Print
  container.querySelector('#print-itinerary-btn')?.addEventListener('click', () => {
    window.print();
  });
}

  /**
 * SAFARNAMA - Module 3: Yatra Saathi (Safety & Assistance / Travel Companion)
 */



function renderYatraSaathi(container, app) {
  container.innerHTML = `
    <!-- Saathi Header -->
    <section class="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-stone-800">
      <div class="max-w-7xl mx-auto space-y-4">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 text-xs font-semibold border border-rose-500/30">
          <span>🛡️ 24x7 PILGRIM SAFETY & ASSISTANCE</span>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 class="text-3xl sm:text-4xl font-serif font-bold">Yatra Saathi Companion</h1>
            <p class="text-sm text-stone-300 max-w-2xl mt-1">
              "Every step of the yatra, looked after." Verified emergency helplines, live mountain weather alerts, high-altitude medical guidance, and instant 1-tap SOS assistance.
            </p>
          </div>
          <button id="saathi-emergency-sos-btn" class="px-6 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-xl shadow-rose-600/30 hover:scale-105 transition-all flex items-center gap-2 animate-pulse">
            <span class="text-lg">🚨</span>
            <span>Trigger Emergency SOS</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Main Saathi Dashboard Grid -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      <!-- 1. Emergency Helplines Quick-Call Grid -->
      <div class="space-y-4">
        <div class="flex flex-wrap items-end justify-between gap-2 border-b border-stone-200 pb-3">
          <div>
            <span class="text-xs font-bold text-rose-700 uppercase tracking-wider">Direct Assistance</span>
            <h2 class="text-2xl font-serif font-bold text-stone-900">Verified Emergency Helplines</h2>
          </div>
          <div class="text-xs text-stone-500 italic">Verify numbers before departure • 24x7 Control Rooms</div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${emergencyHelplines.map(item => `
            <div class="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3 ${item.priority === 'urgent' ? 'border-rose-200 bg-rose-50/20' : ''}">
              <div class="flex items-start justify-between">
                <div class="flex items-center gap-2.5">
                  <span class="text-2xl">${item.icon}</span>
                  <div>
                    <span class="text-[10px] font-bold text-stone-400 uppercase tracking-wider">${item.category}</span>
                    <h3 class="font-serif font-bold text-stone-900 text-base leading-tight">${item.name}</h3>
                  </div>
                </div>
              </div>

              <p class="text-xs text-stone-600 leading-relaxed">${item.desc}</p>

              <div class="pt-2 border-t border-stone-100 flex items-center justify-between">
                <span class="font-mono text-base font-bold text-stone-900">${item.number}</span>
                <a href="tel:${item.number.replace(/[^0-9]/g, '')}" class="px-4 py-2 rounded-xl bg-stone-900 hover:bg-rose-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5">
                  <span>📞 Call Now</span>
                </a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 2. Weather Watch Section (Demo Data Clearly Labeled) -->
      <div class="space-y-4">
        <div class="flex flex-wrap items-end justify-between gap-2 border-b border-stone-200 pb-3">
          <div>
            <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Himalayan Weather Watch</span>
            <h2 class="text-2xl font-serif font-bold text-stone-900">Shrine Climates & Road Conditions</h2>
          </div>
          <div class="text-xs px-2.5 py-1 rounded-md bg-stone-100 text-stone-600 font-semibold border border-stone-200">
            DEMO / SAMPLE DATA — Always verify with local BRO checkpost
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${weatherWatchData.map(w => `
            <div class="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm space-y-4">
              <div class="flex justify-between items-start">
                <div>
                  <h3 class="font-serif font-bold text-stone-900 text-lg">${w.location}</h3>
                  <div class="text-xs font-mono text-stone-500">Altitude: ${w.altitude}</div>
                </div>
                <span class="px-2.5 py-1 rounded-lg text-xs font-bold border ${w.statusColor}">
                  ${w.statusLevel}
                </span>
              </div>

              <!-- Temperature & Condition -->
              <div class="flex items-baseline justify-between py-1">
                <div class="text-3xl font-serif font-bold text-stone-900">${w.temp}</div>
                <div class="text-xs font-medium text-stone-700">${w.condition}</div>
              </div>

              <div class="grid grid-cols-3 gap-2 text-center text-xs bg-stone-50 rounded-xl p-2.5 border border-stone-100">
                <div>
                  <div class="text-[10px] text-stone-400 font-bold uppercase">Rain Risk</div>
                  <div class="font-semibold text-stone-800">${w.rainRisk}</div>
                </div>
                <div>
                  <div class="text-[10px] text-stone-400 font-bold uppercase">Wind</div>
                  <div class="font-semibold text-stone-800">${w.wind}</div>
                </div>
                <div>
                  <div class="text-[10px] text-stone-400 font-bold uppercase">Night Low</div>
                  <div class="font-semibold text-rose-700">${w.nightTemp}</div>
                </div>
              </div>

              <div class="text-xs text-stone-600 bg-amber-50/60 p-2.5 rounded-xl border border-amber-100">
                <strong>Road Status:</strong> ${w.roadStatus}
              </div>

              <div class="text-[11px] text-stone-400 flex justify-between">
                <span>${w.advisory}</span>
                <span>${w.lastUpdated}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 3. Altitude Safety & Mountain Sickness Guide -->
      <div class="space-y-4">
        <div class="border-b border-stone-200 pb-3">
          <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Medical Preparedness</span>
          <h2 class="text-2xl font-serif font-bold text-stone-900">High-Altitude Acclimatization & AMS Protocol</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          ${altitudeSafetyGuide.map(guide => `
            <div class="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm space-y-2">
              <div class="w-8 h-8 rounded-lg bg-orange-100 text-orange-800 flex items-center justify-center font-bold text-sm">
                ✓
              </div>
              <h3 class="font-serif font-bold text-stone-900 text-base">${guide.title}</h3>
              <p class="text-xs text-stone-600 leading-relaxed">${guide.text}</p>
            </div>
          `).join('')}
        </div>
      </div>

    </section>
  `;

  container.querySelector('#saathi-emergency-sos-btn')?.addEventListener('click', () => {
    app.openEmergencyModal();
  });
}

  /**
 * SAFARNAMA - Module: Temple Directory & Detailed Shrine Viewer
 */




function renderTempleDirectory(container, app, initialCategory = null) {
  let currentSearch = '';
  let currentCategory = initialCategory || 'all';
  let currentState = 'all';

  function render() {
    // Filter items
    const filtered = templesDirectory.filter(t => {
      const matchSearch = currentSearch === '' || 
        t.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
        t.city.toLowerCase().includes(currentSearch.toLowerCase()) ||
        t.state.toLowerCase().includes(currentSearch.toLowerCase()) ||
        t.tags.some(tag => tag.toLowerCase().includes(currentSearch.toLowerCase()));

      const matchCat = currentCategory === 'all' || 
        (currentCategory === 'char-dham' && t.category === 'Char Dham') ||
        (currentCategory === 'jyotirlinga' && (t.category === 'Jyotirlinga' || t.tags.includes('Jyotirlinga'))) ||
        (currentCategory === 'shakti-peetha' && t.category === 'Shakti Peeth') ||
        (currentCategory === 'famous-temples' && t.category === 'Famous Temple') ||
        (currentCategory === 'hindu' && t.religion === 'Hindu') ||
        (currentCategory === 'sikh' && t.religion === 'Sikh') ||
        (currentCategory === 'buddhist' && t.religion === 'Buddhist') ||
        (currentCategory === 'jain' && t.religion === 'Jain');

      const matchState = currentState === 'all' || t.state.toLowerCase().includes(currentState.toLowerCase());

      return matchSearch && matchCat && matchState;
    });

    container.innerHTML = `
      <!-- Directory Header -->
      <section class="bg-gradient-to-b from-[#FAF7F2] to-[#F5EFEB] py-12 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
        <div class="max-w-7xl mx-auto space-y-6">
          <div>
            <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Sacred Directory</span>
            <h1 class="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mt-1">Hindu Temples & Sacred Shrines of India</h1>
            <p class="text-sm text-stone-600 max-w-2xl mt-1">
              Explore authentic shrine histories, exact aarti schedules, sanctity etiquette, dress code guidelines, and verified visitor information.
            </p>
          </div>

          <!-- Search & Filter Controls -->
          <div class="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
              <!-- Search Bar -->
              <div class="md:col-span-8 relative">
                <input 
                  type="text" 
                  id="directory-search-input" 
                  placeholder="Search temple name, city (e.g. Kedarnath, Varanasi, Tirupati, Puri)..."
                  value="${currentSearch}"
                  class="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                />
                <span class="absolute left-3.5 top-3.5 text-stone-400">🔍</span>
              </div>

              <!-- State Filter -->
              <div class="md:col-span-4">
                <select id="directory-state-select" class="w-full px-3 py-3 rounded-xl border border-stone-300 text-stone-800 text-sm bg-white focus:ring-2 focus:ring-orange-500 outline-none">
                  <option value="all" ${currentState === 'all' ? 'selected' : ''}>All States & Regions</option>
                  <option value="Uttarakhand" ${currentState === 'Uttarakhand' ? 'selected' : ''}>Uttarakhand (Char Dham)</option>
                  <option value="Uttar Pradesh" ${currentState === 'Uttar Pradesh' ? 'selected' : ''}>Uttar Pradesh (Varanasi/Ayodhya)</option>
                  <option value="Gujarat" ${currentState === 'Gujarat' ? 'selected' : ''}>Gujarat (Somnath/Dwarka)</option>
                  <option value="Tamil Nadu" ${currentState === 'Tamil Nadu' ? 'selected' : ''}>Tamil Nadu (Madurai/Rameswaram)</option>
                  <option value="Andhra Pradesh" ${currentState === 'Andhra Pradesh' ? 'selected' : ''}>Andhra Pradesh (Tirupati)</option>
                  <option value="Odisha" ${currentState === 'Odisha' ? 'selected' : ''}>Odisha (Puri)</option>
                  <option value="Madhya Pradesh" ${currentState === 'Madhya Pradesh' ? 'selected' : ''}>Madhya Pradesh (Ujjain)</option>
                  <option value="Punjab" ${currentState === 'Punjab' ? 'selected' : ''}>Punjab (Amritsar)</option>
                  <option value="Bihar" ${currentState === 'Bihar' ? 'selected' : ''}>Bihar (Bodh Gaya)</option>
                  <option value="Assam" ${currentState === 'Assam' ? 'selected' : ''}>Assam (Kamakhya)</option>
                  <option value="Rajasthan" ${currentState === 'Rajasthan' ? 'selected' : ''}>Rajasthan (Dilwara)</option>
                </select>
              </div>
            </div>

            <!-- Category Pills -->
            <div class="flex flex-wrap gap-2 pt-1" id="category-pills">
              <button data-cat="all" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold ${currentCategory === 'all' ? 'bg-orange-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}">All Shrines</button>
              <button data-cat="char-dham" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold ${currentCategory === 'char-dham' ? 'bg-orange-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}">Char Dham</button>
              <button data-cat="jyotirlinga" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold ${currentCategory === 'jyotirlinga' ? 'bg-orange-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}">12 Jyotirlingas</button>
              <button data-cat="shakti-peetha" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold ${currentCategory === 'shakti-peetha' ? 'bg-orange-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}">Shakti Peethas</button>
              <button data-cat="famous-temples" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold ${currentCategory === 'famous-temples' ? 'bg-orange-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}">Grand Temples</button>
              <button data-cat="sikh" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold ${currentCategory === 'sikh' ? 'bg-orange-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}">Sikh Gurdwaras</button>
              <button data-cat="buddhist" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold ${currentCategory === 'buddhist' ? 'bg-orange-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}">Buddhist Shrines</button>
              <button data-cat="jain" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold ${currentCategory === 'jain' ? 'bg-orange-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}">Jain Tirths</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Temple Cards Grid -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        ${filtered.length === 0 ? `
          <div class="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8 space-y-3">
            <div class="text-4xl">🛕</div>
            <h3 class="font-serif font-bold text-stone-900 text-lg">No shrines found</h3>
            <p class="text-xs text-stone-500">Try adjusting your keyword, religion filter, or state selection.</p>
            <button id="reset-filters-btn" class="px-4 py-2 rounded-xl bg-orange-600 text-white text-xs font-semibold">Reset Filters</button>
          </div>
        ` : `
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filtered.map(temple => {
              const isSaved = Storage.isTempleSaved(temple.id);
              return `
                <div class="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
                  <div>
                    <div class="relative h-52 overflow-hidden bg-stone-100">
                      <img src="${temple.image}" alt="${temple.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      <div class="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur text-white text-xs font-mono font-medium">
                        ${temple.altitude}
                      </div>
                      <button 
                        data-bookmark-id="${temple.id}" 
                        class="absolute top-3 right-3 w-8 h-8 rounded-full ${isSaved ? 'bg-orange-600 text-white' : 'bg-white/80 text-stone-700'} hover:scale-110 flex items-center justify-center text-sm shadow-md transition-all"
                        title="Save to My Yatra"
                      >
                        ${isSaved ? '★' : '☆'}
                      </button>
                    </div>

                    <div class="p-5 space-y-3">
                      <div>
                        <div class="text-xs font-bold text-orange-700 uppercase tracking-wider">${temple.city}, ${temple.state}</div>
                        <h3 class="font-serif font-bold text-stone-900 text-lg mt-0.5">${temple.name}</h3>
                        <p class="text-xs text-stone-600 mt-1 line-clamp-2">${temple.description}</p>
                      </div>

                      <div class="bg-stone-50 rounded-xl p-3 text-xs space-y-1 border border-stone-100 text-stone-700">
                        <div class="flex justify-between">
                          <span class="text-stone-400">Timings:</span>
                          <span class="font-medium truncate max-w-[170px]">${temple.timings.split('&')[0]}</span>
                        </div>
                        <div class="flex justify-between">
                          <span class="text-stone-400">Aarti:</span>
                          <span class="font-medium text-orange-800 truncate max-w-[170px]">${temple.aartiTimings.split('|')[0]}</span>
                        </div>
                      </div>

                      <div class="flex flex-wrap gap-1">
                        ${temple.tags.map(t => `<span class="text-[10px] px-2 py-0.5 rounded bg-stone-100 text-stone-600">#${t}</span>`).join('')}
                      </div>
                    </div>
                  </div>

                  <div class="p-5 pt-0 border-t border-stone-100 flex gap-2">
                    <button data-detail-id="${temple.id}" class="flex-1 py-2.5 rounded-xl bg-stone-900 hover:bg-orange-600 text-white text-xs font-semibold transition-colors text-center">
                      View Details & Rules
                    </button>
                    <button data-plan-dest="${temple.id}" class="px-4 py-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 text-xs font-bold transition-colors">
                      Plan
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </section>
    `;

    attachDirectoryEvents(container, app, render, (search, cat, st) => {
      currentSearch = search;
      currentCategory = cat;
      currentState = st;
    });
  }

  render();
}

function attachDirectoryEvents(container, app, render, updateState) {
  const searchInput = container.querySelector('#directory-search-input');
  searchInput?.addEventListener('input', (e) => {
    updateState(e.target.value, container.querySelector('#category-pills .bg-orange-600')?.getAttribute('data-cat') || 'all', container.querySelector('#directory-state-select').value);
    render();
  });

  const stateSelect = container.querySelector('#directory-state-select');
  stateSelect?.addEventListener('change', (e) => {
    updateState(searchInput.value, container.querySelector('#category-pills .bg-orange-600')?.getAttribute('data-cat') || 'all', e.target.value);
    render();
  });

  container.querySelectorAll('#category-pills button').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');
      updateState(searchInput.value, cat, stateSelect.value);
      render();
    });
  });

  container.querySelector('#reset-filters-btn')?.addEventListener('click', () => {
    updateState('', 'all', 'all');
    render();
  });

  // Details
  container.querySelectorAll('[data-detail-id]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-detail-id');
      app.openTempleDetails(id);
    });
  });

  // Plan
  container.querySelectorAll('[data-plan-dest]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-plan-dest');
      app.navigate('planner', { destination: id });
    });
  });

  // Bookmark toggle
  container.querySelectorAll('[data-bookmark-id]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = el.getAttribute('data-bookmark-id');
      const temple = templesDirectory.find(t => t.id === id);
      if (temple) {
        const isSaved = Storage.toggleSaveTemple(temple);
        render();
        app.showToast(isSaved ? `★ Saved ${temple.name} to My Yatra` : `Removed ${temple.name} from saved items`);
      }
    });
  });
}

  /**
 * SAFARNAMA - Module: Explore India & Nearby Sacred Treks
 */

const nearbyDestinations = [
  {
    id: 'chopta-tungnath',
    name: 'Chopta & Tungnath (Highest Shiva Temple)',
    location: 'Rudraprayag, Uttarakhand',
    altitude: '3,680 m',
    category: 'Sacred Trek / Panch Kedar',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    description: 'Chopta, known as the "Mini Switzerland of Uttarakhand", is the base for the 3.5 km scenic stone trek to Tungnath, the highest Shiva temple on Earth.',
    nearbyTo: 'Kedarnath & Guptkashi (35 km)',
    bestSeason: 'April to November',
    tags: ['Panch Kedar', 'Meadows', 'Himalayan Views']
  },
  {
    id: 'valley-of-flowers',
    name: 'Valley of Flowers & Hemkund Sahib',
    location: 'Chamoli, Uttarakhand',
    altitude: '3,858 m',
    category: 'UNESCO World Heritage / High Trek',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    description: 'A vibrant high-altitude botanical wonderland carpeted in over 500 species of alpine wild flowers, alongside the sacred high-altitude Sikh gurdwara of Hemkund Sahib.',
    nearbyTo: 'Badrinath & Govindghat (25 km)',
    bestSeason: 'July to September',
    tags: ['UNESCO Heritage', 'Alpine Flowers', 'Hemkund Sahib']
  },
  {
    id: 'mana-village',
    name: 'Mana Village (Last Indian Village)',
    location: 'Chamoli, Uttarakhand',
    altitude: '3,200 m',
    category: 'Cultural & Mythological',
    image: 'https://images.unsplash.com/photo-1609137144827-c1d0f5e3be5c?auto=format&fit=crop&w=1200&q=80',
    description: 'Located only 3 km past Badrinath temple on the Indo-Tibetan border. Features Vyas Gufa, where Maharishi Vyasa composed the Mahabharata, and Bhim Pul stone bridge over Saraswati river.',
    nearbyTo: 'Badrinath (3 km direct motorable road)',
    bestSeason: 'May to October',
    tags: ['Last Village', 'Mahabharata', 'Saraswati River']
  },
  {
    id: 'rishikesh-triveni',
    name: 'Rishikesh (Yoga Capital & Triveni Ghat)',
    location: 'Dehradun / Tehri, Uttarakhand',
    altitude: '372 m',
    category: 'Gateway / Spiritual City',
    image: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    description: 'The world capital of Yoga and gateway to the Himalayas. Famous for soul-stirring Ganga Aarti at Parmarth Niketan, Ram Jhula, and pristine ashrams.',
    nearbyTo: 'Haridwar (25 km) & Dehradun Airport (20 km)',
    bestSeason: 'September to May',
    tags: ['Yoga Capital', 'Ganga Aarti', 'Gateway']
  },
  {
    id: 'harshil-valley',
    name: 'Harshil Valley (Apple Village)',
    location: 'Uttarkashi, Uttarakhand',
    altitude: '2,620 m',
    category: 'Scenic Valley / Gangotri Route',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    description: 'Pristine hidden hamlet nestled amidst dense Deodar forests and gushing Bhagirathi waters on the way to Gangotri Dham. Famous for crisp Wilson apples.',
    nearbyTo: 'Gangotri Dham (25 km)',
    bestSeason: 'April to June & Sept to Nov',
    tags: ['Apple Orchards', 'Pine Forests', 'Riverside Stay']
  },
  {
    id: 'devprayag-sangam',
    name: 'Devprayag (Birthplace of River Ganga)',
    location: 'Tehri Garhwal, Uttarakhand',
    altitude: '830 m',
    category: 'Panch Prayag / Sacred Confluence',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    description: 'The supreme sacred confluence where the turquoise waters of Bhagirathi merge with the calm green Alaknanda to officially become the holy River Ganga.',
    nearbyTo: 'Rishikesh (70 km) on NH-58',
    bestSeason: 'All Year Round',
    tags: ['Panch Prayag', 'Holy Confluence', 'Raghunath Temple']
  }
];

function renderExploreIndia(container, app) {
  container.innerHTML = `
    <!-- Explore Header -->
    <section class="bg-gradient-to-b from-[#FAF7F2] to-[#F5EFEB] py-12 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
      <div class="max-w-7xl mx-auto space-y-4">
        <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Beyond the Main Shrines</span>
        <h1 class="text-3xl sm:text-4xl font-serif font-bold text-stone-900">Explore Sacred Treks & Nearby Wonders</h1>
        <p class="text-sm text-stone-600 max-w-2xl">
          Extend your pilgrimage with awe-inspiring Himalayan valleys, holy river confluences (Panch Prayags), and high-altitude alpine trails surrounding the Char Dham circuit.
        </p>
      </div>
    </section>

    <!-- Cards Grid -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${nearbyDestinations.map(item => `
          <div class="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
            <div>
              <div class="relative h-56 overflow-hidden bg-stone-100">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div class="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur text-white text-xs font-mono font-medium">
                  ${item.altitude}
                </div>
                <div class="absolute top-3 right-3 px-2.5 py-1 rounded bg-orange-600 text-white text-xs font-semibold">
                  ${item.category.split('/')[0]}
                </div>
              </div>

              <div class="p-5 space-y-3">
                <div>
                  <div class="text-xs font-bold text-orange-700 uppercase">${item.location}</div>
                  <h3 class="font-serif font-bold text-stone-900 text-lg mt-0.5">${item.name}</h3>
                  <p class="text-xs text-stone-600 mt-1 line-clamp-3 leading-relaxed">${item.description}</p>
                </div>

                <div class="bg-stone-50 rounded-xl p-3 text-xs space-y-1 border border-stone-100 text-stone-700">
                  <div class="flex justify-between">
                    <span class="text-stone-400">Proximity:</span>
                    <span class="font-medium text-stone-800">${item.nearbyTo}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-stone-400">Best Season:</span>
                    <span class="text-stone-700">${item.bestSeason}</span>
                  </div>
                </div>

                <div class="flex flex-wrap gap-1">
                  ${item.tags.map(t => `<span class="text-[10px] px-2 py-0.5 rounded bg-stone-100 text-stone-600 font-medium">#${t}</span>`).join('')}
                </div>
              </div>
            </div>

            <div class="p-5 pt-0">
              <button data-plan-nearby="${item.name}" class="w-full py-2.5 rounded-xl bg-orange-50 hover:bg-orange-600 text-orange-800 hover:text-white text-xs font-bold transition-all text-center">
                Include in My AI Itinerary &rarr;
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;

  container.querySelectorAll('[data-plan-nearby]').forEach(btn => {
    btn.addEventListener('click', () => {
      app.navigate('planner');
      app.showToast('✨ Nearby excursion added to AI Planner considerations!');
    });
  });
}

  /**
 * SAFARNAMA - Module: Offline Mode, Smart Packing Checklist & Readiness Engine
 */




function renderOfflineManager(container, app) {
  function render() {
    const packingState = Storage.getPackingState();
    const isDownloaded = Storage.isOfflinePackDownloaded();
    const readinessScore = Storage.calculateReadinessScore();

    container.innerHTML = `
      <!-- Offline & Readiness Header -->
      <section class="bg-gradient-to-b from-[#FAF7F2] to-[#F5EFEB] py-12 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
        <div class="max-w-7xl mx-auto space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Himalayan Connectivity Preparedness</span>
              <h1 class="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mt-1">Offline Yatra Pack & Packing Checklist</h1>
              <p class="text-sm text-stone-600 max-w-2xl mt-1">
                Mountain networks frequently drop above Guptkashi & Barkot. Download your offline survival pack, verified helplines, and tick your high-altitude essentials checklist.
              </p>
            </div>

            <!-- Dynamic Readiness Gauge Card -->
            <div class="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm flex items-center gap-4 min-w-[240px]">
              <div class="relative w-16 h-16 flex items-center justify-center">
                <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path class="text-stone-200" stroke-width="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="text-orange-600 transition-all duration-700" stroke-dasharray="${readinessScore}, 100" stroke-width="3.5" stroke-linecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <span class="absolute font-serif font-bold text-stone-900 text-base">${readinessScore}%</span>
              </div>
              <div>
                <div class="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Yatra Readiness</div>
                <div class="font-serif font-bold text-stone-900 text-sm">
                  ${readinessScore >= 80 ? '🌟 Fully Prepared!' : (readinessScore >= 50 ? '🟡 Good Progress' : '🟠 Preparation Needed')}
                </div>
                <div class="text-[11px] text-stone-500 mt-0.5">
                  ${readinessScore >= 80 ? 'Ready for mountain trails' : 'Complete checklist items below'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Section Grid -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        <!-- Offline Pack Downloader Card -->
        <div class="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-white rounded-3xl p-8 shadow-xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div class="space-y-2 max-w-2xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
              <span>📥 PROGRESSIVE WEB APP (PWA) OFFLINE STORAGE</span>
            </div>
            <h2 class="text-2xl font-serif font-bold">Download Complete Offline Yatra Pack</h2>
            <p class="text-xs text-stone-300 leading-relaxed">
              Stores emergency contact numbers, saved itineraries, temple opening timings, Aarti schedules, and mountain sickness instructions directly into your browser local cache so they work with zero internet.
            </p>
            <div class="flex flex-wrap gap-4 pt-1 text-xs text-stone-400">
              <span>✓ Works without mobile network</span>
              <span>✓ Instant access during power cuts</span>
              <span>✓ Zero data charges</span>
            </div>
          </div>

          <div>
            <button 
              id="download-offline-pack-btn" 
              class="px-6 py-4 rounded-2xl ${isDownloaded ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-orange-600 hover:bg-orange-700'} text-white font-bold text-sm shadow-lg transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <span>${isDownloaded ? '✓ Offline Pack Downloaded' : '📥 Download Offline Pack (2.4 MB)'}</span>
            </button>
          </div>
        </div>

        <!-- Smart Packing Checklist -->
        <div class="space-y-6">
          <div class="flex flex-wrap items-end justify-between gap-2 border-b border-stone-200 pb-3">
            <div>
              <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Himalayan Essentials</span>
              <h2 class="text-2xl font-serif font-bold text-stone-900">Smart Pilgrimage Packing Checklist</h2>
            </div>
            <button id="reset-checklist-btn" class="text-xs text-stone-500 hover:text-stone-800 font-semibold underline">Reset Checklist</button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${packingCategories.map(cat => `
              <div class="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-4">
                <div class="flex items-center gap-3 border-b border-stone-100 pb-3">
                  <span class="text-2xl">${cat.icon}</span>
                  <div>
                    <h3 class="font-serif font-bold text-stone-900 text-base">${cat.name}</h3>
                    <p class="text-[11px] text-stone-500">${cat.description}</p>
                  </div>
                </div>

                <div class="space-y-2.5">
                  ${cat.items.map(item => {
                    const isChecked = !!packingState[item.id];
                    return `
                      <label class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-stone-50 transition-colors cursor-pointer group">
                        <input 
                          type="checkbox" 
                          data-item-id="${item.id}" 
                          ${isChecked ? 'checked' : ''}
                          class="mt-1 w-4 h-4 text-orange-600 rounded border-stone-300 focus:ring-orange-500"
                        />
                        <div class="text-xs flex-1">
                          <span class="${isChecked ? 'line-through text-stone-400 font-normal' : 'text-stone-800 font-medium'} group-hover:text-stone-950">
                            ${item.name}
                          </span>
                          ${item.required ? `<span class="ml-1 text-[10px] text-rose-600 font-bold">*Compulsory</span>` : ''}
                        </div>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      </section>
    `;

    attachOfflineEvents(container, app, render);
  }

  render();
}

function attachOfflineEvents(container, app, render) {
  // Download Pack
  container.querySelector('#download-offline-pack-btn')?.addEventListener('click', () => {
    Storage.setOfflinePackDownloaded(true);
    render();
    app.showToast('📥 Offline Yatra Pack successfully downloaded & cached for offline usage!');
  });

  // Checkbox toggles
  container.querySelectorAll('input[data-item-id]').forEach(input => {
    input.addEventListener('change', (e) => {
      const id = e.target.getAttribute('data-item-id');
      const state = Storage.getPackingState();
      state[id] = e.target.checked;
      Storage.savePackingState(state);
      render();
    });
  });

  // Reset
  container.querySelector('#reset-checklist-btn')?.addEventListener('click', () => {
    if (confirm('Reset all checked packing items?')) {
      Storage.savePackingState({});
      render();
    }
  });
}

  /**
 * SAFARNAMA - Module: My Yatra (Personal Saved Trips, Readiness & Profile)
 */



function renderMyYatra(container, app) {
  function render() {
    const savedItineraries = Storage.getSavedItineraries();
    const savedTemples = Storage.getSavedTemples();
    const readinessScore = Storage.calculateReadinessScore();
    const isDownloaded = Storage.isOfflinePackDownloaded();

    container.innerHTML = `
      <!-- My Yatra Header -->
      <section class="bg-gradient-to-b from-[#FAF7F2] to-[#F5EFEB] py-12 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
        <div class="max-w-7xl mx-auto space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Pilgrim Dashboard</span>
              <h1 class="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mt-1">My Yatra Sanctuary</h1>
              <p class="text-sm text-stone-600 max-w-2xl mt-1">
                Your personalized pilgrimage control center. Manage your saved routes, bookmarked sacred shrines, offline survival packs, and preparation readiness.
              </p>
            </div>

            <!-- Readiness Badge -->
            <div class="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex items-center gap-3">
              <div class="text-3xl font-serif font-bold text-orange-700">${readinessScore}%</div>
              <div class="text-xs">
                <div class="font-bold text-stone-800">Trip Readiness</div>
                <div class="text-stone-500">${readinessScore >= 80 ? 'Ready for travel' : 'Checklist pending'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Dashboard Grid -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        <!-- Saved Itineraries Section -->
        <div class="space-y-4">
          <div class="flex flex-wrap items-end justify-between gap-2 border-b border-stone-200 pb-3">
            <div>
              <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Saved Circuits</span>
              <h2 class="text-2xl font-serif font-bold text-stone-900">Your AI Pilgrimage Itineraries</h2>
            </div>
            <button id="create-new-plan-btn" class="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors">
              + Plan New Circuit
            </button>
          </div>

          ${savedItineraries.length === 0 ? `
            <div class="text-center py-12 bg-white rounded-3xl border border-stone-200 p-6 space-y-3">
              <div class="text-4xl">🗺️</div>
              <h3 class="font-serif font-bold text-stone-900 text-base">No saved itineraries yet</h3>
              <p class="text-xs text-stone-500 max-w-md mx-auto">
                Generate an AI customized itinerary for Char Dham or any sacred shrine and click "Save Itinerary" to store it here.
              </p>
              <button id="empty-plan-now-btn" class="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-xs font-bold">
                Start Planning Now &rarr;
              </button>
            </div>
          ` : `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${savedItineraries.map(item => `
                <div class="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-4 hover:border-orange-300 transition-all flex flex-col justify-between">
                  <div class="space-y-3">
                    <div class="flex justify-between items-start">
                      <div>
                        <span class="text-[10px] font-bold text-orange-700 uppercase tracking-wider">Starting: ${item.startingLocation || 'Delhi'}</span>
                        <h3 class="font-serif font-bold text-stone-900 text-lg mt-0.5">${item.title || 'Char Dham Yatra'}</h3>
                      </div>
                      <span class="px-2.5 py-1 rounded-lg bg-orange-50 text-orange-800 text-xs font-bold">
                        ₹${(item.totalCost || 0).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div class="grid grid-cols-3 gap-2 text-center text-xs bg-stone-50 rounded-xl p-2.5 border border-stone-100 text-stone-700">
                      <div>
                        <div class="text-[10px] text-stone-400 font-bold uppercase">Dates</div>
                        <div class="font-semibold truncate">${item.departureDate || 'May 2026'}</div>
                      </div>
                      <div>
                        <div class="text-[10px] text-stone-400 font-bold uppercase">Pilgrims</div>
                        <div class="font-semibold">${item.travellers || 4} (${item.travellerType ? item.travellerType.split(' ')[0] : 'Family'})</div>
                      </div>
                      <div>
                        <div class="text-[10px] text-stone-400 font-bold uppercase">Budget</div>
                        <div class="font-semibold uppercase text-orange-800">${item.budgetTier || 'Moderate'}</div>
                      </div>
                    </div>

                    ${item.days ? `
                      <div class="text-xs text-stone-600">
                        <span class="font-medium text-stone-800">${item.days.length} Days Itinerary:</span> ${item.days.map(d => d.toLocation || d.title).slice(0, 4).join(' &rarr; ')} ...
                      </div>
                    ` : ''}
                  </div>

                  <div class="pt-3 border-t border-stone-100 flex gap-2">
                    <button data-open-plan-id="${item.id}" class="flex-1 py-2 rounded-xl bg-stone-900 hover:bg-orange-600 text-white text-xs font-semibold transition-colors">
                      Open in Planner
                    </button>
                    <button data-delete-plan-id="${item.id}" class="px-3 py-2 rounded-xl bg-stone-100 hover:bg-rose-100 text-stone-600 hover:text-rose-700 text-xs font-semibold transition-colors" title="Delete Itinerary">
                      🗑️
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>

        <!-- Saved Bookmarked Shrines -->
        <div class="space-y-4">
          <div class="border-b border-stone-200 pb-3">
            <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Bookmarked Sacred Places</span>
            <h2 class="text-2xl font-serif font-bold text-stone-900">Your Saved Temples (${savedTemples.length})</h2>
          </div>

          ${savedTemples.length === 0 ? `
            <div class="text-center py-8 bg-white rounded-2xl border border-stone-200 text-xs text-stone-500">
              No bookmarked shrines yet. Save Char Dham stops from your itinerary cards to build your personal sacred list.
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              ${savedTemples.map(t => `
                <div class="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex items-center justify-between gap-3 hover:border-orange-300 transition-all">
                  <div class="flex items-center gap-3">
                    <img src="${t.image}" alt="${t.name}" class="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <h4 class="font-serif font-bold text-stone-900 text-sm truncate max-w-[140px]">${t.name}</h4>
                      <div class="text-[11px] text-stone-500">${t.city}, ${t.state}</div>
                    </div>
                  </div>
                  <button data-remove-saved-temple="${t.id}" class="text-stone-400 hover:text-rose-600 text-sm" title="Remove">✕</button>
                </div>
              `).join('')}
            </div>
          `}
        </div>

      </section>
    `;

    attachMyYatraEvents(container, app, render);
  }

  render();
}

function attachMyYatraEvents(container, app, render) {
  container.querySelector('#create-new-plan-btn')?.addEventListener('click', () => app.navigate('planner'));
  container.querySelector('#empty-plan-now-btn')?.addEventListener('click', () => app.navigate('planner'));

  container.querySelectorAll('[data-open-plan-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      app.navigate('planner');
    });
  });

  container.querySelectorAll('[data-delete-plan-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-delete-plan-id');
      if (confirm('Delete this saved itinerary?')) {
        Storage.removeSavedItinerary(id);
        render();
        app.showToast('Itinerary removed.');
      }
    });
  });

  container.querySelectorAll('[data-remove-saved-temple]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove-saved-temple');
      Storage.toggleSaveTemple({ id });
      render();
      app.showToast('Temple removed from bookmarks.');
    });
  });
}

  /**
 * SAFARNAMA - Module: Yatra Smriti (Sacred Memories, Journals & Reflections)
 */



function renderSmritiJournal(container, app) {
  function render() {
    const entries = Storage.getJournalEntries();

    container.innerHTML = `
      <!-- Smriti Header -->
      <section class="bg-gradient-to-b from-[#FAF7F2] to-[#F5EFEB] py-12 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
        <div class="max-w-7xl mx-auto space-y-4">
          <span class="text-xs font-bold text-orange-700 uppercase tracking-wider">Memories & Experiences</span>
          <h1 class="text-3xl sm:text-4xl font-serif font-bold text-stone-900">Yatra Smriti Journal</h1>
          <p class="text-sm text-stone-600 max-w-2xl">
            A sacred space to pen your reflections, prayers, transformative moments, and memories during your pilgrimage across Bharat.
          </p>
        </div>
      </section>

      <!-- Main Journal Section -->
      <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        <!-- New Entry Form -->
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-5">
          <div class="border-b border-stone-100 pb-3">
            <h3 class="font-serif font-bold text-stone-900 text-lg">Write New Sacred Reflection</h3>
            <p class="text-xs text-stone-500">Record darshan feelings, aarti experiences, or mountain lessons.</p>
          </div>

          <form id="journal-entry-form" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-xs font-bold text-stone-600 uppercase">Shrine / Location</label>
                <input type="text" id="journal-shrine" placeholder="e.g. Shri Kedarnath Dham" required class="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
              </div>
              <div class="space-y-1">
                <label class="text-xs font-bold text-stone-600 uppercase">Date of Visit</label>
                <input type="date" id="journal-date" value="2026-05-18" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
              </div>
            </div>

            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-600 uppercase">Title of Reflection</label>
              <input type="text" id="journal-title" placeholder="e.g. Dawn Bhasma Aarti under the stars" required class="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>

            <div class="space-y-1">
              <label class="text-xs font-bold text-stone-600 uppercase">Your Words / Spiritual Experience</label>
              <textarea id="journal-text" rows="4" placeholder="Describe the divine atmosphere, feelings during the temple darshan, bells ringing in the mountain air..." required class="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-orange-500 outline-none"></textarea>
            </div>

            <div class="flex justify-end">
              <button type="submit" class="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md transition-all">
                Save Reflection &rarr;
              </button>
            </div>
          </form>
        </div>

        <!-- Entries List -->
        <div class="space-y-4">
          <h3 class="font-serif font-bold text-stone-900 text-xl">Saved Sacred Chronicles (${entries.length})</h3>
          
          ${entries.length === 0 ? `
            <div class="text-center py-10 bg-white rounded-3xl border border-stone-200 text-xs text-stone-500 space-y-1">
              <div class="text-3xl">🪔</div>
              <p>Your journal is fresh and empty. Write your first reflection above!</p>
            </div>
          ` : `
            <div class="space-y-4">
              ${entries.map(e => `
                <div class="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-2">
                  <div class="flex justify-between items-start">
                    <div>
                      <span class="text-[10px] font-bold text-orange-700 uppercase tracking-wider">${e.shrine} • ${e.date}</span>
                      <h4 class="font-serif font-bold text-stone-900 text-base mt-0.5">${e.title}</h4>
                    </div>
                    <span class="text-[10px] text-stone-400 font-mono">${new Date(e.createdAt).toLocaleDateString('en-IN')}</span>
                  </div>
                  <p class="text-xs text-stone-700 leading-relaxed whitespace-pre-line">${e.text}</p>
                </div>
              `).join('')}
            </div>
          `}
        </div>

      </section>
    `;

    const form = container.querySelector('#journal-entry-form');
    form?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const shrine = container.querySelector('#journal-shrine').value;
      const date = container.querySelector('#journal-date').value;
      const title = container.querySelector('#journal-title').value;
      const text = container.querySelector('#journal-text').value;

      Storage.saveJournalEntry({ shrine, date, title, text });
      render();
      app.showToast('🪔 Sacred reflection preserved in Yatra Smriti!');
    });
  }

  render();
}

  /**
 * SAFARNAMA - Main Controller & Universal Navigation Router
 */













function initApp() {
  const appContainer = document.getElementById('app-main-content');
  const headerNavLinks = document.querySelectorAll('header nav [data-nav-target]');
  const allNavLinks = document.querySelectorAll('[data-nav-target]');
  const mobileMenuBtn = document.getElementById('mobile-menu-toggle-btn');
  const mobileMenuDrawer = document.getElementById('mobile-nav-drawer');

  // Emergency SOS Buttons
  const navSosBtn = document.getElementById('nav-emergency-sos-btn');
  const mobileSosBtn = document.getElementById('mobile-emergency-sos-btn');

  let currentView = 'home';
  let deferredPrompt = null;

  // Listen for PWA install event
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  const App = {
    currentView,

    navigate(viewName, params = {}) {
      currentView = viewName;
      this.currentView = viewName;

      // Update URL Hash cleanly without page reload
      if (window.location.hash !== '#' + viewName) {
        window.history.pushState(null, '', '#' + viewName);
      }

      // Update Header Navigation Highlights
      headerNavLinks.forEach(link => {
        const target = link.getAttribute('data-nav-target');
        if (target === viewName) {
          link.classList.add('text-orange-600', 'font-bold', 'border-b-2', 'border-orange-600');
          link.classList.remove('text-stone-700', 'font-medium');
        } else {
          link.classList.remove('text-orange-600', 'font-bold', 'border-b-2', 'border-orange-600');
          link.classList.add('text-stone-700', 'font-medium');
        }
      });

      // Close mobile menu if open
      if (mobileMenuDrawer) {
        mobileMenuDrawer.classList.add('hidden');
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Render corresponding module
      switch (viewName) {
        case 'home':
        case 'khoj':
          renderHomeKhoj(appContainer, this);
          break;
        case 'planner':
        case 'yojna':
          renderAiPlanner(appContainer, this, params);
          break;
        case 'saathi':
          renderYatraSaathi(appContainer, this);
          break;
        case 'explore':
          renderExploreIndia(appContainer, this);
          break;
        case 'offline':
          renderOfflineManager(appContainer, this);
          break;
        case 'myyatra':
        case 'profile':
          renderMyYatra(appContainer, this);
          break;
        case 'smriti':
          renderSmritiJournal(appContainer, this);
          break;
        default:
          renderHomeKhoj(appContainer, this);
      }
    },

    showToast(message, duration = 3500) {
      const toast = document.getElementById('app-toast');
      if (!toast) return;
      toast.textContent = message;
      toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
      toast.classList.add('opacity-100', 'translate-y-0');

      setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
      }, duration);
    },

    openEmergencyModal() {
      const modal = document.getElementById('emergency-sos-modal');
      if (!modal) return;
      modal.classList.remove('hidden');

      // Geolocation check
      const geoInfo = document.getElementById('sos-gps-coords');
      if (geoInfo && navigator.geolocation) {
        geoInfo.textContent = 'Acquiring GPS satellite fix...';
        navigator.geolocation.getCurrentPosition(
          pos => {
            geoInfo.innerHTML = `<span class="text-emerald-400 font-mono font-bold">Lat: ${pos.coords.latitude.toFixed(4)}, Lon: ${pos.coords.longitude.toFixed(4)} (Accuracy: ${Math.round(pos.coords.accuracy)}m)</span>`;
          },
          err => {
            geoInfo.innerHTML = `<span class="text-amber-300 font-mono text-xs">GPS sensor offline / permission denied. Current Area: Garhwal Himalayas Sector (Sonprayag / Joshimath Route).</span>`;
          },
          { timeout: 7000 }
        );
      }
    },

    closeEmergencyModal() {
      const modal = document.getElementById('emergency-sos-modal');
      if (modal) modal.classList.add('hidden');
    },

    openTempleDetails(shrineOrTempleId) {
      let data = templesDirectory.find(t => t.id === shrineOrTempleId);
      if (!data) {
        const shrine = charDhamShrines.find(s => s.id === shrineOrTempleId);
        if (shrine) {
          data = {
            id: shrine.id,
            name: `Shri ${shrine.name} Dham (${shrine.hindiName})`,
            city: shrine.district,
            state: shrine.state,
            altitude: shrine.altitude,
            image: shrine.image,
            description: shrine.significance,
            timings: `Morning: ${shrine.timings.morningOpening} - ${shrine.timings.closing}`,
            aartiTimings: `Evening Aarti: ${shrine.timings.eveningAarti} | Mangal: ${shrine.timings.morningAarti}`,
            dressCode: 'Modest warm clothing. Shoes prohibited in inner courtyard.',
            photography: 'Strictly prohibited in sanctum sanctorum.',
            accessibility: shrine.roadAccess,
            specialFeatures: shrine.specialFeatures || [],
            safetyTips: shrine.safetyTips
          };
        }
      }

      if (!data) return;

      const modal = document.getElementById('temple-detail-modal');
      const body = document.getElementById('temple-detail-body');
      if (!modal || !body) return;

      const isSaved = Storage.isTempleSaved(data.id);

      body.innerHTML = `
        <div class="relative h-64 overflow-hidden rounded-t-3xl bg-stone-900">
          <img src="${data.image}" alt="${data.name}" class="w-full h-full object-cover" onerror="this.src='./${data.id}.svg'" />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent"></div>
          <div class="absolute bottom-4 left-6 right-6 text-white">
            <div class="text-xs font-mono text-amber-300">${data.altitude || 'Sacred Shrine'} • ${data.city}, ${data.state}</div>
            <h3 class="text-2xl font-serif font-bold">${data.name}</h3>
          </div>
          <button id="close-detail-modal-x" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center text-lg hover:bg-black transition-colors">✕</button>
        </div>

        <div class="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          <p class="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">${data.description}</p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3.5 rounded-xl bg-orange-50/70 border border-orange-100 space-y-1">
              <div class="font-bold text-orange-800 uppercase text-[10px]">Darshan & Opening Timings</div>
              <div class="font-medium text-stone-900">${data.timings}</div>
            </div>
            <div class="p-3.5 rounded-xl bg-orange-50/70 border border-orange-100 space-y-1">
              <div class="font-bold text-orange-800 uppercase text-[10px]">Sacred Aarti Slots</div>
              <div class="font-medium text-stone-900">${data.aartiTimings}</div>
            </div>
          </div>

          <div class="space-y-3 bg-stone-50 rounded-2xl p-4 border border-stone-200 text-xs">
            <h4 class="font-serif font-bold text-stone-900 text-sm">Sanctity & Etiquette Rules</h4>
            <div class="space-y-1.5 text-stone-700">
              <div><strong>👔 Dress Code:</strong> ${data.dressCode || 'Modest traditional Indian attire.'}</div>
              <div><strong>📷 Photography:</strong> ${data.photography || 'Prohibited in sanctum.'}</div>
              <div><strong>♿ Access:</strong> ${data.accessibility || 'Road accessible.'}</div>
            </div>
          </div>

          ${data.safetyTips ? `
            <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
              <strong>⛰️ Mountain & Health Note:</strong> ${data.safetyTips}
            </div>
          ` : ''}

          <div class="flex gap-3 pt-2">
            <button id="modal-plan-yatra-btn" class="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-all text-center">
              Plan Yatra to this Shrine &rarr;
            </button>
            <button id="modal-bookmark-btn" class="px-5 py-3 rounded-xl ${isSaved ? 'bg-orange-100 text-orange-800' : 'bg-stone-100 text-stone-800'} text-xs font-bold transition-all">
              ${isSaved ? '★ Saved in My Yatra' : '☆ Bookmark'}
            </button>
          </div>
        </div>
      `;

      modal.classList.remove('hidden');

      document.getElementById('close-detail-modal-x')?.addEventListener('click', () => modal.classList.add('hidden'));
      document.getElementById('modal-plan-yatra-btn')?.addEventListener('click', () => {
        modal.classList.add('hidden');
        App.navigate('planner', { destination: data.id });
      });
      document.getElementById('modal-bookmark-btn')?.addEventListener('click', () => {
        Storage.toggleSaveTemple(data);
        modal.classList.add('hidden');
        App.showToast(`Saved ${data.name} to My Yatra`);
      });
    }
  };

  // Nav Click Listeners across the document
  allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-nav-target');
      App.navigate(target);
    });
  });

  // Mobile menu toggle
  mobileMenuBtn?.addEventListener('click', () => {
    mobileMenuDrawer?.classList.toggle('hidden');
  });

  // SOS Triggers
  navSosBtn?.addEventListener('click', () => App.openEmergencyModal());
  mobileSosBtn?.addEventListener('click', () => App.openEmergencyModal());

  // Close SOS Modal
  document.getElementById('close-sos-modal-btn')?.addEventListener('click', () => App.closeEmergencyModal());
  document.getElementById('sos-modal-backdrop')?.addEventListener('click', () => App.closeEmergencyModal());

  // Network Offline Detector
  window.addEventListener('online', () => {
    const banner = document.getElementById('offline-status-banner');
    if (banner) banner.classList.add('hidden');
    App.showToast('🟢 Online: Network connectivity restored.');
  });

  window.addEventListener('offline', () => {
    const banner = document.getElementById('offline-status-banner');
    if (banner) banner.classList.remove('hidden');
    App.showToast('⚠️ You are offline. Saved Yatra Pack & Helplines are available.', 5000);
  });

  // Handle URL Hash navigation on load and popstate
  function handleHash() {
    const hash = window.location.hash.replace('#', '') || 'home';
    App.navigate(hash);
  }

  window.addEventListener('hashchange', handleHash);
  handleHash();

  window.SafarnamaApp = App;
}


  // Instant Execution
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
