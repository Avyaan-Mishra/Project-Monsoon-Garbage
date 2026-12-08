export const JABALPUR_CENTER = [23.1815, 79.9864];

export const JABALPUR_AREAS = [
  { id: 'napier', name: 'Napier Town', lat: 23.1667, lng: 79.9333, vuln: 0.72, reason: 'Dense commercial drains & flat gradient' },
  { id: 'wright', name: 'Wright Town', lat: 23.1620, lng: 79.9260, vuln: 0.78, reason: 'Low-lying pockets near stadium & older storm lines' },
  { id: 'garha', name: 'Garha', lat: 23.1650, lng: 79.8950, vuln: 0.85, reason: 'Proximity to nallahs & heavy runoff from slopes' },
  { id: 'ranjhi', name: 'Ranjhi', lat: 23.1950, lng: 80.0250, vuln: 0.68, reason: 'Industrial runoff & clogged roadside culverts' },
  { id: 'madan', name: 'Madan Mahal', lat: 23.1530, lng: 79.9150, vuln: 0.90, reason: 'Hillside runoff + underpass waterlogging' },
  { id: 'vijay', name: 'Vijay Nagar', lat: 23.1880, lng: 79.9120, vuln: 0.60, reason: 'Rapidly expanding concrete cover, medium drainage' },
  { id: 'sadar', name: 'Sadar', lat: 23.1580, lng: 79.9530, vuln: 0.52, reason: 'Cantonment drainage, moderate localized pooling' },
  { id: 'gorakhpur', name: 'Gorakhpur', lat: 23.1480, lng: 79.9300, vuln: 0.82, reason: 'Narrow market drains & uncovered chamber risks' },
  { id: 'adhartal', name: 'Adhartal', lat: 23.2150, lng: 79.9550, vuln: 0.76, reason: 'Low-lying tank overflow & highway waterlogging' },
  { id: 'tilwara', name: 'Tilwara', lat: 23.1150, lng: 79.8750, vuln: 0.88, reason: 'Narmada backwater & low riverbank elevation' },
  { id: 'shakti', name: 'Shakti Nagar', lat: 23.1550, lng: 79.9050, vuln: 0.74, reason: 'Sloped runoff collecting at junction points' },
  { id: 'katangi', name: 'Katangi Road', lat: 23.2050, lng: 79.9200, vuln: 0.80, reason: 'Highway shoulder flooding & blocked side drains' },
];

export const HAZARD_TYPES = [
  { id: 'open_manhole', label: 'Open manhole', color: '#dc2626', icon: '🕳️' },
  { id: 'uncovered_drain', label: 'Uncovered drain chamber', color: '#ea580c', icon: '⚠️' },
  { id: 'waterlogging', label: 'Waterlogging', color: '#2563eb', icon: '🌊' },
  { id: 'blocked_drain', label: 'Blocked drain', color: '#ca8a04', icon: '🚧' },
  { id: 'fallen_tree', label: 'Fallen tree/wire', color: '#7c3aed', icon: '⚡' },
];

export const SEED_REPORTS = [
  {
    id: 'r1',
    type: 'uncovered_drain',
    area: 'Gorakhpur',
    lat: 23.1485,
    lng: 79.9312,
    note: 'Uncovered storm drain chamber near main market crossing, hard to spot in rain.',
    upvotes: 14,
    resolved: false,
    createdAt: Date.now() - 3600 * 1000 * 5,
  },
  {
    id: 'r2',
    type: 'waterlogging',
    area: 'Madan Mahal',
    lat: 23.1535,
    lng: 79.9160,
    note: 'Knee-deep water near underpass after 40 mins of rain.',
    upvotes: 21,
    resolved: false,
    createdAt: Date.now() - 3600 * 1000 * 2,
  },
  {
    id: 'r3',
    type: 'open_manhole',
    area: 'Wright Town',
    lat: 23.1628,
    lng: 79.9275,
    note: 'Missing manhole lid beside footpath.',
    upvotes: 9,
    resolved: false,
    createdAt: Date.now() - 3600 * 1000 * 9,
  },
];

export const SHELTERS = [
  { id: 's1', name: 'NSCB Medical College Hospital', type: 'Hospital', area: 'Garha', lat: 23.1510, lng: 79.8825, phone: '0761-2370951' },
  { id: 's2', name: 'Victoria District Hospital', type: 'Hospital', area: 'Napier Town', lat: 23.1695, lng: 79.9370, phone: '0761-2622022' },
  { id: 's3', name: 'Wright Town Stadium Relief Camp', type: 'Shelter', area: 'Wright Town', lat: 23.1610, lng: 79.9240, phone: '0761-2400100' },
  { id: 's4', name: 'Ranjhi Community Hall', type: 'Shelter', area: 'Ranjhi', lat: 23.1965, lng: 80.0230, phone: '0761-2330411' },
  { id: 's5', name: 'Adhartal Krishi Kendra Relief Point', type: 'Relief Point', area: 'Adhartal', lat: 23.2130, lng: 79.9580, phone: '0761-2681122' },
  { id: 's6', name: 'Sadar Cantonment Relief Center', type: 'Shelter', area: 'Sadar', lat: 23.1570, lng: 79.9540, phone: '0761-2620555' },
  { id: 's7', name: 'Gorakhpur Civic Center', type: 'Relief Point', area: 'Gorakhpur', lat: 23.1490, lng: 79.9290, phone: '0761-2410777' },
];

export const DONATION_CAUSES = [
  { id: 'food', name: 'Emergency food and water kits', goal: 50000 },
  { id: 'boats', name: 'Rescue boats and pumps', goal: 120000 },
  { id: 'drains', name: 'Drain cleaning and repair fund', goal: 80000 },
  { id: 'shelter', name: 'Shelter supplies', goal: 60000 },
];

export const SEED_DONATIONS = [
  { id: 'd1', causeId: 'drains', amount: 1000, name: 'Ananya S.', time: Date.now() - 86400000 },
  { id: 'd2', causeId: 'food', amount: 500, name: 'Rohan V.', time: Date.now() - 43200000 },
  { id: 'd3', causeId: 'boats', amount: 2500, name: 'Jabalpur Youth Club', time: Date.now() - 7200000 },
  { id: 'd4', causeId: 'shelter', amount: 500, name: 'Anonymous', time: Date.now() - 3600000 },
];

export const CHECKLIST = {
  before: [
    'Pack an emergency kit (torch, power bank, first-aid, medicines, dry food, 3L water/person).',
    'Save Jabalpur emergency numbers (112, 108, 1077) on speed dial.',
    'Keep important documents in waterproof zip pouches.',
    'Report any uncovered drain chambers or open manholes in your lane.',
  ],
  during: [
    'Switch off main electrical supply if water enters your ground floor.',
    'Never wade or drive through flooded streets—hidden open drains are fatal.',
    'Stay away from fallen power lines, transformers, and flooded underpasses.',
    'Move to higher floors or the nearest verified relief shelter if water rises.',
  ],
  after: [
    'Boil or chlorinate drinking water until municipal supply is declared safe.',
    'Check walls, wiring, and gas lines before turning power back on.',
    'Avoid stagnant water to prevent dengue, leptospirosis, and skin infections.',
    'Report damaged roads, blocked drains, or fallen trees on Monsoon Shield.',
  ],
};

export const TRANSLATIONS = {
  en: {
    appTitle: 'Project Monsoon Shield',
    subtitle: 'Jabalpur Flood & Hazard Resilience',
    offline: 'Offline - showing last saved data',
    about: 'About',
    tabMap: 'Map',
    tabReport: 'Report',
    tabHelp: 'Help',
    tabDonate: 'Donate',
    tabPrepare: 'Prepare',
    sos: 'SOS',
    demoStorm: 'Demo Storm',
    simulated: 'Simulated',
    lastUpdated: 'Last updated',
    currentRain: 'Current Rain',
    next24h: 'Next 24h Total',
    riskLevel: 'Risk Level',
    whatIf: 'What-If 24h Rainfall',
    top5: 'Top 5 Risky Areas',
  },
  hi: {
    appTitle: 'प्रोजेक्ट मानसून शील्ड',
    subtitle: 'जबलपुर बाढ़ एवं जलभराव सुरक्षा',
    offline: 'ऑफ़लाइन - अंतिम सहेजा गया डेटा',
    about: 'जानकारी',
    tabMap: 'नक्शा',
    tabReport: 'रिपोर्ट',
    tabHelp: 'मदद',
    tabDonate: 'दान',
    tabPrepare: 'तैयारी',
    sos: 'आपातकाल',
    demoStorm: 'डेमो तूफान',
    simulated: 'काल्पनिक',
    lastUpdated: 'अंतिम अपडेट',
    currentRain: 'वर्तमान बारिश',
    next24h: 'अगले 24 घंटे',
    riskLevel: 'जोखिम स्तर',
    whatIf: 'यदि 24 घंटे में बारिश हो',
    top5: 'शीर्ष 5 जोखिम वाले क्षेत्र',
  },
};

export function getRiskInfo(score) {
  if (score >= 80) return { label: 'Severe', color: '#dc2626', bg: 'bg-red-600 text-white' };
  if (score >= 45) return { label: 'High', color: '#ea580c', bg: 'bg-orange-500 text-white' };
  if (score >= 20) return { label: 'Moderate', color: '#eab308', bg: 'bg-yellow-400 text-slate-900' };
  return { label: 'Low', color: '#16a34a', bg: 'bg-emerald-600 text-white' };
}

export function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function compressImageToBase64(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxW = 320;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.6));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}
