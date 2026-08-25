/**
 * SAFARNAMA - Comprehensive Char Dham & Sacred Shrines Data
 */

export const charDhamShrines = [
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

export const sacredCategories = [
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

export const popularPilgrimages = [
  {
    id: 'kedarnath',
    name: 'Kedarnath Jyotirlinga',
    location: 'Rudraprayag, Uttarakhand',
    category: 'Char Dham / Jyotirlinga',
    altitude: '3,583 m',
    shortDesc: 'Ancient stone temple situated in the Mandakini valley beneath majestic snow-clad Himalayan peaks.',
    image: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=800&q=80',
    tags: ['Jyotirlinga', 'Char Dham', 'High Trek']
  },
  {
    id: 'badrinath',
    name: 'Badrinath Temple',
    location: 'Chamoli, Uttarakhand',
    category: 'Char Dham / Maha Vishnu',
    altitude: '3,300 m',
    shortDesc: 'Colorful Himalayan shrine of Badri Vishal on the banks of Alaknanda between Nar and Narayan peaks.',
    image: 'https://images.unsplash.com/photo-1609137144827-c1d0f5e3be5c?auto=format&fit=crop&w=800&q=80',
    tags: ['Char Dham', 'Vishnu Peeth', 'Mana Village']
  },
  {
    id: 'somnath',
    name: 'Somnath Jyotirlinga',
    location: 'Prabhas Patan, Gujarat',
    category: 'First Jyotirlinga',
    altitude: 'Sea Level',
    shortDesc: 'The eternal shrine on the Arabian Sea shore, rebuilt seven times and embodying eternal spiritual resilience.',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    tags: ['1st Jyotirlinga', 'Sea View', 'Light & Sound Show']
  },
  {
    id: 'tirupati',
    name: 'Tirupati Balaji (Venkateswara)',
    location: 'Tirumala Hills, Andhra Pradesh',
    category: 'Famous Temple',
    altitude: '853 m',
    shortDesc: 'The world-famous temple of Lord Venkateswara on seven sacred hills of Tirumala.',
    image: 'https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?auto=format&fit=crop&w=1200&q=80',
    tags: ['Kalyug Vaikunth', 'Laddu Prasadam', 'Hill Shrine']
  },
  {
    id: 'jagannath-puri',
    name: 'Jagannath Temple Puri',
    location: 'Puri, Odisha',
    category: 'Bada Char Dham',
    altitude: 'Sea Level',
    shortDesc: 'Sacred seat of Lord Jagannath, Balabhadra and Subhadra famous for the annual Rath Yatra and Mahaprasad.',
    image: 'https://images.unsplash.com/photo-1600100397608-f010e421a998?auto=format&fit=crop&w=1200&q=80',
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
    image: 'https://images.unsplash.com/photo-1621847468516-1ed5d0df56fe?auto=format&fit=crop&w=800&q=80',
    tags: ['Bada Char Dham', 'Dwarkadhish', '52-Gaj Dhwaja']
  },
  {
    id: 'mahakaleshwar',
    name: 'Mahakaleshwar Jyotirlinga',
    location: 'Ujjain, Madhya Pradesh',
    category: 'Dakshinmukhi Jyotirlinga',
    altitude: '492 m',
    shortDesc: 'The south-facing Jyotirlinga of Kaal (Time & Death) world-famous for its dawn Bhasma Aarti.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    tags: ['Bhasma Aarti', 'Kshipra River', 'Mahakal Corridor']
  }
];
