/**
 * SAFARNAMA - Module 1: Yatra Khoj (Homepage & Discovery Hub)
 */
import { charDhamShrines, sacredCategories, popularPilgrimages } from '../data/shrinesData.js';

export function renderHomeKhoj(container, app) {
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
