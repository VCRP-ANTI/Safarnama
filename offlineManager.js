/**
 * SAFARNAMA - Module: Offline Mode, Smart Packing Checklist & Readiness Engine
 */

import { packingCategories } from '../data/packingData.js';
import { Storage } from '../utils/storage.js';

export function renderOfflineManager(container, app) {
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
