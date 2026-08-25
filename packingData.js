/**
 * SAFARNAMA - Smart Packing Checklist Data for Pilgrimages
 */

export const packingCategories = [
  {
    id: 'essentials',
    name: 'Mandatory Documents & Essentials',
    icon: '📄',
    description: 'Government IDs, biometric tokens, and cash required for checkposts',
    items: [
      { id: 'p1', name: 'Government ID (Aadhaar / Voter ID / Passport) + 2 Photocopies', required: true, checked: false },
      { id: 'p2', name: 'Char Dham Biometric Yatra E-Pass / Registration Slip', required: true, checked: false },
      { id: 'p3', name: 'Helicopter / Special Darshan VIP Slips (if booked)', required: false, checked: false },
      { id: 'p4', name: 'Physical Cash (₹5,000 - ₹10,000 in small denominations; ATMs frequently offline above Guptkashi)', required: true, checked: false },
      { id: 'p5', name: 'Printed copy of Safarnama Offline Yatra Pack & Emergency Numbers', required: true, checked: false }
    ]
  },
  {
    id: 'clothing',
    name: 'Clothing & Thermal Layers',
    icon: '🧥',
    description: 'Layered clothing engineered for 0°C to 28°C mountain variations',
    items: [
      { id: 'p6', name: 'Thermal inner wear (Upper + Lower - Merino wool or fleece)', required: true, checked: false },
      { id: 'p7', name: 'Windproof & Waterproof Heavy Winter Jacket / Down Parka', required: true, checked: false },
      { id: 'p8', name: 'Heavy-duty Waterproof Rain Poncho / Raincoat (compulsory for Kedarnath/Yamunotri treks)', required: true, checked: false },
      { id: 'p9', name: 'Quick-dry Trekking Pants (2-3 pairs) & comfortable cotton shirts', required: true, checked: false },
      { id: 'p10', name: 'Woollen Beanie / Monkey Cap covering ears + Woollen Neck Gaiter', required: true, checked: false },
      { id: 'p11', name: 'Insulated Waterproof Gloves + 4 pairs of heavy woollen socks', required: true, checked: false },
      { id: 'p12', name: 'Traditional modest attire for temple entry (Dhoti/Kurta or Saree/Salwar)', required: false, checked: false }
    ]
  },
  {
    id: 'health',
    name: 'Health, Medicine & First-Aid',
    icon: '💊',
    description: 'High-altitude medical kit and personal prescriptions',
    items: [
      { id: 'p13', name: 'Personal chronic prescription medicines (15-day supply with doctor prescription)', required: true, checked: false },
      { id: 'p14', name: 'High-Altitude Sickness Meds (Diamox / Acetazolamide - as prescribed)', required: true, checked: false },
      { id: 'p15', name: 'Pain relief sprays (Volini/Moov) & Paracetamol / Combiflam', required: true, checked: false },
      { id: 'p16', name: 'Motion sickness tablets (Avomine / Ondansetron for winding mountain ghat roads)', required: true, checked: false },
      { id: 'p17', name: 'Glucose powder (Glucon-D), Electrolyte / ORS packets & Energy Bars', required: true, checked: false },
      { id: 'p18', name: 'Band-aids, Crepe bandage, Cotton, Antiseptic lotion (Dettol/Betadine)', required: true, checked: false },
      { id: 'p19', name: 'High-SPF Sunscreen (SPF 50+), UV Lip Balm & Cold Cream', required: true, checked: false },
      { id: 'p20', name: 'Portable Finger Pulse Oximeter (to monitor blood oxygen at 3,500m+)', required: false, checked: false }
    ]
  },
  {
    id: 'gear',
    name: 'Trek Gear, Footwear & Electronics',
    icon: '🥾',
    description: 'Durable gear for high terrain comfort and power backup',
    items: [
      { id: 'p21', name: 'Sturdy Ankle-Support Waterproof Trekking Boots (well broken-in)', required: true, checked: false },
      { id: 'p22', name: 'Lightweight Telescopic Trekking Poles with rubber tips (reduces 25% knee stress)', required: true, checked: false },
      { id: 'p23', name: 'Heavy-duty 20,000mAh Power Bank (batteries drain 2x faster in cold)', required: true, checked: false },
      { id: 'p24', name: 'Bright LED Headlamp / Torch with extra batteries', required: true, checked: false },
      { id: 'p25', name: 'Insulated Stainless Steel Thermos Flask (keeps warm water for 12 hours)', required: true, checked: false },
      { id: 'p26', name: 'BSNL / Jio 4G SIM card (BSNL has the widest coverage in remote Kedarnath/Badrinath pockets)', required: true, checked: false }
    ]
  }
];
