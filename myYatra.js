/**
 * SAFARNAMA - Module: My Yatra (Personal Saved Trips, Readiness & Profile)
 */

import { Storage } from '../utils/storage.js';

export function renderMyYatra(container, app) {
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
