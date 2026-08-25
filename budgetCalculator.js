/**
 * SAFARNAMA - Multi-Variable Dynamic Budget & Trip Cost Estimator
 */

export function calculateTripBudget(params) {
  const {
    travellerCount = 2,
    tripDurationDays = 10,
    budgetTier = 'moderate', // 'economy' | 'moderate' | 'premium'
    outboundTransport = 'train', // 'flight' | 'train' | 'bus' | 'car' | 'cab' | 'own'
    internalTransport = 'cab', // 'bus' | 'shared_taxi' | 'cab' | 'helicopter' | 'trek' | 'palki'
    mobility = 'none' // 'palki' | 'pony' | 'wheelchair' | 'none'
  } = params;

  const count = Math.max(1, parseInt(travellerCount, 10));
  const days = Math.max(1, parseInt(tripDurationDays, 10));
  const roomsNeeded = Math.ceil(count / 2);

  // 1. Outbound Transport Cost (Round trip per person / vehicle)
  let outboundPerPerson = 0;
  let outboundPerVehicle = 0;

  switch (outboundTransport) {
    case 'flight':
      outboundPerPerson = 7500; // Delhi/Mumbai/Bengaluru to Dehradun (Jolly Grant)
      break;
    case 'train':
      outboundPerPerson = 1600; // 3rd/2nd AC to Haridwar/Rishikesh/Kathgodam
      break;
    case 'bus':
      outboundPerPerson = 850; // Volvo / Deluxe State Transport
      break;
    case 'car':
    case 'cab':
      outboundPerVehicle = 18000; // Dedicated round trip cab from Delhi/NCR to Gateway
      break;
    case 'own':
      outboundPerVehicle = 8000; // Fuel & Highway Tolls
      break;
    default:
      outboundPerPerson = 1500;
  }

  const totalOutboundTransport = (outboundPerPerson * count) + outboundPerVehicle;

  // 2. Internal Mountain Circuit Transport Cost
  let internalDailyCost = 0;
  let specialTransitTotal = 0;

  switch (internalTransport) {
    case 'helicopter':
      // Dedicated cab for road legs + Kedarnath Heli ticket
      internalDailyCost = 4200; // Cab for mountain days
      specialTransitTotal = 8500 * count; // Kedarnath Heli Return
      break;
    case 'palki':
      internalDailyCost = 4200;
      specialTransitTotal = 9500 * count; // Palki for Yamunotri + Kedarnath
      break;
    case 'cab':
      internalDailyCost = 4500; // Dedicated Innova/Ertiga per day for circuit
      break;
    case 'shared_taxi':
      internalDailyCost = 650 * count; // Per head shared Sumo/Bolero
      break;
    case 'bus':
      internalDailyCost = 400 * count; // UTC / GMOU mountain buses
      break;
    case 'trek':
    default:
      internalDailyCost = 3500; // Basic road support
  }

  // Additional mobility cost
  if (mobility === 'palki' && internalTransport !== 'palki') {
    specialTransitTotal += 8000 * count;
  } else if (mobility === 'pony') {
    specialTransitTotal += 3500 * count;
  }

  const totalInternalTransport = (internalDailyCost * (days - 1)) + specialTransitTotal;

  // 3. Accommodation Cost (Per Room Per Night)
  let roomRatePerNight = 1800; // Moderate GMVN / 3-star standard
  if (budgetTier === 'economy') roomRatePerNight = 950; // Ashram / GMVN Dorm / Basic lodge
  if (budgetTier === 'premium') roomRatePerNight = 4800; // Luxury mountain resort / boutique camps

  const totalAccommodation = roomRatePerNight * roomsNeeded * (days - 1);

  // 4. Food, Hydration & Prasad (Per Person Per Day)
  let foodPerPersonPerDay = 650;
  if (budgetTier === 'economy') foodPerPersonPerDay = 350;
  if (budgetTier === 'premium') foodPerPersonPerDay = 1400;

  const totalFoodPrasad = foodPerPersonPerDay * count * days;

  // 5. Special Puja, Temple Offerings, Bio Passes, Porter/Guide
  let pujaAndPortersPerPerson = 1200;
  if (budgetTier === 'economy') pujaAndPortersPerPerson = 450;
  if (budgetTier === 'premium') pujaAndPortersPerPerson = 3800; // VIP Abhishek, priority queues, personal guide

  const totalPujaAndPorters = pujaAndPortersPerPerson * count;

  // 6. Emergency & Weather Disruption Buffer (12%)
  const subtotal = totalOutboundTransport + totalInternalTransport + totalAccommodation + totalFoodPrasad + totalPujaAndPorters;
  const emergencyBuffer = Math.round(subtotal * 0.12);

  const grandTotal = subtotal + emergencyBuffer;
  const perPerson = Math.round(grandTotal / count);
  const perPersonPerDay = Math.round(perPerson / days);

  return {
    grandTotal,
    perPerson,
    perPersonPerDay,
    breakdown: {
      outboundTransport: totalOutboundTransport,
      internalTransport: totalInternalTransport,
      accommodation: totalAccommodation,
      foodAndPrasad: totalFoodPrasad,
      pujaAndPermits: totalPujaAndPorters,
      emergencyBuffer: emergencyBuffer
    },
    meta: {
      travellers: count,
      days: days,
      rooms: roomsNeeded,
      tier: budgetTier,
      isEstimate: true,
      disclaimer: 'SAMPLE ESTIMATE — Actual costs vary depending on season peak (May-June) and official government rates.'
    }
  };
}
