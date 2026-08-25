/**
 * SAFARNAMA - Aarti & Darshan Schedule Conflict Detection Engine
 * Evaluates arrival timestamps against temple darshan windows, aarti hours, and physiological fatigue
 */

export function parseTimeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)?/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3] ? match[3].toUpperCase() : null;

  if (period === 'PM' && hours < 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function formatMinutesToTime(totalMinutes) {
  let hours = Math.floor(totalMinutes / 60) % 24;
  const minutes = totalMinutes % 60;
  const period = hours >= 12 ? 'PM' : 'AM';
  if (hours > 12) hours -= 12;
  if (hours === 0) hours = 12;
  const mm = minutes < 10 ? '0' + minutes : minutes;
  const hh = hours < 10 ? '0' + hours : hours;
  return `${hh}:${mm} ${period}`;
}

export function evaluateScheduleConflicts(daySegment, preferences = {}) {
  const conflicts = [];
  const suggestions = [];

  const arrivalMin = parseTimeToMinutes(daySegment.expectedArrival || '05:30 PM');
  const departureMin = parseTimeToMinutes(daySegment.departureTime || '07:00 AM');
  const travelDurationHours = daySegment.travelTimeHours || 5;

  // 1. Aarti Conflict Check
  if (daySegment.templeVisit && daySegment.eveningAartiTime) {
    const aartiMin = parseTimeToMinutes(daySegment.eveningAartiTime);
    // Devotees need at least 30 mins before aarti starts to get into queue/courtyard
    if (arrivalMin > aartiMin) {
      const diffMin = arrivalMin - aartiMin;
      conflicts.push({
        type: 'AARTI_CONFLICT',
        severity: 'critical',
        title: '🔴 AARTI CONFLICT DETECTED',
        description: `Your estimated arrival at ${daySegment.expectedArrival} is ${diffMin} minutes AFTER the sacred Evening Aarti (${daySegment.eveningAartiTime}).`,
        suggestedFix: `Depart from ${daySegment.fromLocation} earlier by at least ${Math.ceil((diffMin + 45) / 30) * 30} minutes (recommended departure: ${formatMinutesToTime(departureMin - (diffMin + 45))}).`
      });
      suggestions.push(`Leave earlier (${formatMinutesToTime(departureMin - (diffMin + 45))}) to reach before evening aarti and secure courtyard entry.`);
    } else if (arrivalMin > (aartiMin - 30)) {
      conflicts.push({
        type: 'AARTI_TIGHT_WINDOW',
        severity: 'warning',
        title: '🟡 TIGHT AARTI ARRIVAL WINDOW',
        description: `You will arrive at ${daySegment.expectedArrival}, only ${aartiMin - arrivalMin} minutes before Evening Aarti (${daySegment.eveningAartiTime}). Queue line may be closed.`,
        suggestedFix: 'Advance morning departure by 45 minutes to guarantee inner courtyard entry.'
      });
    }
  }

  // 2. Darshan Window & Afternoon Bhog Closure Check
  if (daySegment.templeVisit && daySegment.afternoonBreak) {
    // Example afternoon break: 1:00 PM (780 min) to 4:00 PM (960 min)
    const breakStartMin = parseTimeToMinutes(daySegment.afternoonBreak.start || '01:00 PM');
    const breakEndMin = parseTimeToMinutes(daySegment.afternoonBreak.end || '04:00 PM');

    if (arrivalMin >= breakStartMin && arrivalMin < breakEndMin) {
      const waitTime = breakEndMin - arrivalMin;
      conflicts.push({
        type: 'DARSHAN_CLOSURE_WARNING',
        severity: 'warning',
        title: '🟡 DARSHAN TIMING WARNING (AFTERNOON BHOG)',
        description: `Temple sanctum is closed for afternoon Bhog & Shringar between ${daySegment.afternoonBreak.start} and ${daySegment.afternoonBreak.end}. Your arrival at ${daySegment.expectedArrival} means a ${waitTime} minute wait outside.`,
        suggestedFix: `Plan a lunch / scenic rest halt at ${daySegment.suggestedHalt || 'en-route town'} or arrive by ${formatMinutesToTime(breakStartMin - 45)}.`
      });
      suggestions.push(`Temple is closed 1:00 PM - 4:00 PM for Bhog. AI suggests taking an en-route riverside lunch halt.`);
    }
  }

  // 3. Excessive Road Travel Check (Mountain Ghat Safety)
  if (travelDurationHours > 7.5) {
    conflicts.push({
      type: 'OVERLOADED_TRAVEL_DAY',
      severity: 'warning',
      title: '🟡 OVERLOADED TRAVEL DAY (> 8 HOURS ROAD)',
      description: `Schedule contains ${travelDurationHours} hours of continuous mountain driving on winding single-lane ghats. Night driving in Garhwal hills is restricted past 8:00 PM.`,
      suggestedFix: 'Insert an overnight halt at Barkot or Guptkashi to prevent mountain fatigue and motion sickness.'
    });
    suggestions.push('Your current schedule contains excessive road travel. Consider an overnight halt.');
  }

  // 4. Mobility / Low Walking vs Strenuous Trek Check
  if (preferences.mobility === 'palki' || preferences.walking === 'low' || preferences.travellerType?.includes('Elderly') || preferences.travellerType?.includes('Senior')) {
    if (daySegment.trekDistanceKm && daySegment.trekDistanceKm > 4 && daySegment.selectedTransport === 'Trek') {
      conflicts.push({
        type: 'MOBILITY_ASSISTANCE_REQUIRED',
        severity: 'info',
        title: 'ℹ️ LOW WALKING PREFERENCE DETECTED',
        description: `${daySegment.toLocation} involves a ${daySegment.trekDistanceKm} km steep uphill trek. Standard foot trek is not recommended for seniors or low walking capacity.`,
        suggestedFix: 'AI recommends selecting Palki (Doli) or Government Helicopter service.'
      });
      suggestions.push('Low walking / senior preference detected. Consider Palki or Helicopter assistance for comfort.');
    }
  }

  // 5. Train Outbound vs Road Transfer Check
  if (preferences.outboundTransport === 'train' && daySegment.dayNumber === 1) {
    suggestions.push('Train arrival at Haridwar requires an immediate 4.5-hour road ascent to Barkot. Start by 08:00 AM.');
  }

  // 6. Private Cab efficiency
  if (preferences.outboundTransport === 'cab' || preferences.outboundTransport === 'car') {
    suggestions.push('Private cab provides flexibility for instant scenic photo stops at Devprayag & Rudraprayag confluences.');
  }

  return {
    conflicts,
    suggestions,
    hasCriticalConflict: conflicts.some(c => c.severity === 'critical'),
    hasWarning: conflicts.some(c => c.severity === 'warning')
  };
}
