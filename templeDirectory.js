/**
 * SAFARNAMA - Module: Temple Directory & Detailed Shrine Viewer
 */

import { templesDirectory } from '../data/templesData.js';
import { Storage } from '../utils/storage.js';

export function renderTempleDirectory(container, app, initialCategory = null) {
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
