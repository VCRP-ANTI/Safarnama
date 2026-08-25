/**
 * SAFARNAMA - Module: Explore India & Nearby Sacred Treks
 */

export const nearbyDestinations = [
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

export function renderExploreIndia(container, app) {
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
