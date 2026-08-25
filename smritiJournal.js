/**
 * SAFARNAMA - Module: Yatra Smriti (Sacred Memories, Journals & Reflections)
 */

import { Storage } from '../utils/storage.js';

export function renderSmritiJournal(container, app) {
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
