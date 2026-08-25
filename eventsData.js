/**
 * SAFARNAMA - Events, Aarti Timings & Festival Calendar with Route Impact Analysis
 */

export const sacredEventsCalendar = [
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
