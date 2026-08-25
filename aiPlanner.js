/**
 * SAFARNAMA - Module 2: AI-Powered Char Dham Yatra Planner & Smart Route Engine
 */

import { charDhamShrines } from '../data/shrinesData.js';
import { sacredEventsCalendar } from '../data/eventsData.js';
import { evaluateScheduleConflicts, formatMinutesToTime, parseTimeToMinutes } from '../utils/aartiConflictEngine.js';
import { calculateTripBudget } from '../utils/budgetCalculator.js';
import { Storage } from '../utils/storage.js';

export function renderAiPlanner(container, app, initialParams = {}) {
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
