/**
 * SAFARNAMA - Main Controller & Universal Navigation Router
 */

import { renderHomeKhoj } from './modules/homeKhoj.js';
import { renderAiPlanner } from './modules/aiPlanner.js';
import { renderYatraSaathi } from './modules/yatraSaathi.js';
import { renderExploreIndia } from './modules/exploreIndia.js';
import { renderOfflineManager } from './modules/offlineManager.js';
import { renderMyYatra } from './modules/myYatra.js';
import { renderSmritiJournal } from './modules/smritiJournal.js';
import { charDhamShrines } from './data/shrinesData.js';
import { Storage } from './utils/storage.js';

export function initApp() {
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
          <img src="${data.image}" alt="${data.name}" class="w-full h-full object-cover" onerror="this.src='./assets/images/${data.id}.svg'" />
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
