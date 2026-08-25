/**
 * SAFARNAMA - Location & Reverse Geocoding Utility
 */

export async function detectCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        let cityName = 'Current Location';
        let stateName = '';
        let fullAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;

        try {
          // Free OpenStreetMap Nominatim Reverse Geocoding
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
            { headers: { 'User-Agent': 'Safarnama-Pilgrimage-App' } }
          );
          if (response.ok) {
            const data = await response.json();
            const addr = data.address || {};
            cityName = addr.city || addr.town || addr.village || addr.state_district || addr.county || 'Detected City';
            stateName = addr.state || '';
            fullAddress = `${cityName}${stateName ? ', ' + stateName : ''}`;
          }
        } catch (e) {
          console.log('Reverse geocoding fallback to coords');
        }

        resolve({
          latitude,
          longitude,
          accuracy: Math.round(accuracy),
          cityName,
          stateName,
          fullAddress,
          mapsUrl: `https://maps.google.com/?q=${latitude},${longitude}`
        });
      },
      (error) => {
        reject(error);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
}

export const nearbyHelpFacilities = [
  {
    category: 'Hospital & Trauma',
    name: 'AIIMS Rishikesh & Mountain Emergency Center',
    location: 'Virbhadra Road, Rishikesh',
    distance: '3.2 km from Gateway',
    contact: '0135-2462932 / 108',
    open24x7: true,
    icon: '🏥'
  },
  {
    category: 'District Hospital',
    name: 'District Combined Hospital Rudraprayag (Kedarnath Base)',
    location: 'Belni, Rudraprayag',
    distance: 'Direct route to Sonprayag',
    contact: '01364-233340',
    open24x7: true,
    icon: '🏨'
  },
  {
    category: 'SDRF Rescue Camp',
    name: 'State Disaster Response Force (SDRF) Sonprayag Post',
    location: 'Sonprayag Barrier, Gaurikund Route',
    distance: 'Base of Kedarnath Trek',
    contact: '1070 / 01364-233727',
    open24x7: true,
    icon: '🛡️'
  },
  {
    category: 'Army Medical Aid',
    name: 'Military Hospital & Mountain High-Altitude Clinic',
    location: 'Joshimath Cantonment (Badrinath Route)',
    distance: '42 km before Badrinath',
    contact: '01372-222125',
    open24x7: true,
    icon: '🎖️'
  },
  {
    category: 'Police Station',
    name: 'Char Dham Tourism Police Helpdesk Haridwar',
    location: 'Near Railway Station & Har Ki Pauri',
    distance: '1.1 km from Har Ki Pauri',
    contact: '112 / 01334-227000',
    open24x7: true,
    icon: '👮'
  },
  {
    category: 'Emergency Pharmacy',
    name: '24x7 Jan Aushadhi & Oxygen Supply Depot',
    location: 'Janki Chatti Base Camp (Yamunotri Route)',
    distance: 'Start of Yamunotri Trek',
    contact: '108 Ambulance Dispatch',
    open24x7: true,
    icon: '💊'
  }
];
