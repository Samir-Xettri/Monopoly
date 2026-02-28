// Nepali Monopoly — City & Property Data
// Design: Dark Luxe / Neo-Brutalist Game UI
// All prices in Nepali Rupees (Rs.)

export interface City {
  id: string;
  name: string;
  nameNepali: string;
  group: PropertyGroup;
  price: number;
  rent: number;
  houseRent: number[];  // [1h, 2h, 3h, 4h, hotel]
  houseCost: number;
  hotelCost: number;
  mortgage: number;
  description: string;
  province: string;
  population?: string;
}

export type PropertyGroup =
  | 'crimson'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'teal'
  | 'blue'
  | 'purple'
  | 'pink';

export interface GroupInfo {
  id: PropertyGroup;
  label: string;
  color: string;
  textColor: string;
  count: number;
}

export const GROUPS: GroupInfo[] = [
  { id: 'crimson', label: 'Crimson',  color: '#E63946', textColor: '#fff', count: 2 },
  { id: 'orange',  label: 'Orange',   color: '#F4A261', textColor: '#1a1a2e', count: 3 },
  { id: 'yellow',  label: 'Yellow',   color: '#FFD166', textColor: '#1a1a2e', count: 3 },
  { id: 'green',   label: 'Green',    color: '#06D6A0', textColor: '#1a1a2e', count: 3 },
  { id: 'teal',    label: 'Teal',     color: '#2EC4B6', textColor: '#1a1a2e', count: 3 },
  { id: 'blue',    label: 'Blue',     color: '#118AB2', textColor: '#fff', count: 3 },
  { id: 'purple',  label: 'Purple',   color: '#9B5DE5', textColor: '#fff', count: 3 },
  { id: 'pink',    label: 'Pink',     color: '#F72585', textColor: '#fff', count: 2 },
];

export const CITIES: City[] = [
  // Crimson Group (cheapest)
  {
    id: 'birgunj',
    name: 'Birgunj',
    nameNepali: 'वीरगञ्ज',
    group: 'crimson',
    price: 6000,
    rent: 200,
    houseRent: [1000, 3000, 9000, 16000, 25000],
    houseCost: 5000,
    hotelCost: 5000,
    mortgage: 3000,
    description: 'A major industrial and trading city on the Nepal-India border, known as the gateway to Nepal.',
    province: 'Madhesh Province',
    population: '200,000+',
  },
  {
    id: 'janakpur',
    name: 'Janakpur',
    nameNepali: 'जनकपुर',
    group: 'crimson',
    price: 6000,
    rent: 400,
    houseRent: [2000, 6000, 18000, 32000, 45000],
    houseCost: 5000,
    hotelCost: 5000,
    mortgage: 3000,
    description: 'The religious and cultural capital of Madhesh Province, birthplace of Goddess Sita.',
    province: 'Madhesh Province',
    population: '150,000+',
  },

  // Orange Group
  {
    id: 'dharan',
    name: 'Dharan',
    nameNepali: 'धरान',
    group: 'orange',
    price: 10000,
    rent: 600,
    houseRent: [3000, 9000, 27000, 40000, 55000],
    houseCost: 10000,
    hotelCost: 10000,
    mortgage: 5000,
    description: 'A major city in eastern Nepal, known for its military heritage and vibrant culture.',
    province: 'Koshi Province',
    population: '130,000+',
  },
  {
    id: 'itahari',
    name: 'Itahari',
    nameNepali: 'इटहरी',
    group: 'orange',
    price: 10000,
    rent: 600,
    houseRent: [3000, 9000, 27000, 40000, 55000],
    houseCost: 10000,
    hotelCost: 10000,
    mortgage: 5000,
    description: 'A rapidly growing commercial hub in eastern Nepal at the crossroads of major highways.',
    province: 'Koshi Province',
    population: '200,000+',
  },
  {
    id: 'biratnagar',
    name: 'Biratnagar',
    nameNepali: 'विराटनगर',
    group: 'orange',
    price: 12000,
    rent: 800,
    houseRent: [4000, 10000, 30000, 45000, 60000],
    houseCost: 10000,
    hotelCost: 10000,
    mortgage: 6000,
    description: 'The industrial capital of Nepal and the second largest city, a major economic powerhouse.',
    province: 'Koshi Province',
    population: '240,000+',
  },

  // Yellow Group
  {
    id: 'butwal',
    name: 'Butwal',
    nameNepali: 'बुटवल',
    group: 'yellow',
    price: 14000,
    rent: 1000,
    houseRent: [5000, 15000, 45000, 62500, 75000],
    houseCost: 15000,
    hotelCost: 15000,
    mortgage: 7000,
    description: 'A major commercial city in western Nepal, known as the gateway to the western hills.',
    province: 'Lumbini Province',
    population: '180,000+',
  },
  {
    id: 'hetauda',
    name: 'Hetauda',
    nameNepali: 'हेटौंडा',
    group: 'yellow',
    price: 14000,
    rent: 1000,
    houseRent: [5000, 15000, 45000, 62500, 75000],
    houseCost: 15000,
    hotelCost: 15000,
    mortgage: 7000,
    description: 'The industrial city of Bagmati Province, home to major manufacturing industries.',
    province: 'Bagmati Province',
    population: '100,000+',
  },
  {
    id: 'nepalgunj',
    name: 'Nepalgunj',
    nameNepali: 'नेपालगञ्ज',
    group: 'yellow',
    price: 16000,
    rent: 1200,
    houseRent: [6000, 18000, 50000, 70000, 90000],
    houseCost: 15000,
    hotelCost: 15000,
    mortgage: 8000,
    description: 'The major city of mid-western Nepal, serving as a hub for trade and aviation.',
    province: 'Lumbini Province',
    population: '120,000+',
  },

  // Green Group
  {
    id: 'dhangadhi',
    name: 'Dhangadhi',
    nameNepali: 'धनगढी',
    group: 'green',
    price: 18000,
    rent: 1400,
    houseRent: [7000, 20000, 55000, 75000, 100000],
    houseCost: 20000,
    hotelCost: 20000,
    mortgage: 9000,
    description: 'The capital of Sudurpashchim Province, a growing city in far-western Nepal.',
    province: 'Sudurpashchim Province',
    population: '100,000+',
  },
  {
    id: 'bhairahawa',
    name: 'Bhairahawa',
    nameNepali: 'भैरहवा',
    group: 'green',
    price: 18000,
    rent: 1400,
    houseRent: [7000, 20000, 55000, 75000, 100000],
    houseCost: 20000,
    hotelCost: 20000,
    mortgage: 9000,
    description: 'Gateway to Lumbini, the birthplace of Lord Buddha, with an international airport.',
    province: 'Lumbini Province',
    population: '80,000+',
  },
  {
    id: 'mahendranagar',
    name: 'Mahendranagar',
    nameNepali: 'महेन्द्रनगर',
    group: 'green',
    price: 20000,
    rent: 1600,
    houseRent: [8000, 22000, 60000, 80000, 110000],
    houseCost: 20000,
    hotelCost: 20000,
    mortgage: 10000,
    description: 'The largest city in far-western Nepal, a key border trading point with India.',
    province: 'Sudurpashchim Province',
    population: '75,000+',
  },

  // Teal Group
  {
    id: 'bharatpur',
    name: 'Bharatpur',
    nameNepali: 'भरतपुर',
    group: 'teal',
    price: 22000,
    rent: 1800,
    houseRent: [9000, 25000, 70000, 87500, 125000],
    houseCost: 25000,
    hotelCost: 25000,
    mortgage: 11000,
    description: 'The capital of Bagmati Province and gateway to Chitwan National Park.',
    province: 'Bagmati Province',
    population: '280,000+',
  },
  {
    id: 'tulsipur',
    name: 'Tulsipur',
    nameNepali: 'तुलसीपुर',
    group: 'teal',
    price: 22000,
    rent: 1800,
    houseRent: [9000, 25000, 70000, 87500, 125000],
    houseCost: 25000,
    hotelCost: 25000,
    mortgage: 11000,
    description: 'A major city in Dang district, known for its agricultural significance.',
    province: 'Lumbini Province',
    population: '60,000+',
  },
  {
    id: 'dang',
    name: 'Dang',
    nameNepali: 'दाङ',
    group: 'teal',
    price: 24000,
    rent: 2000,
    houseRent: [10000, 30000, 75000, 92500, 140000],
    houseCost: 25000,
    hotelCost: 25000,
    mortgage: 12000,
    description: 'The inner Terai valley district, known for its fertile land and cultural heritage.',
    province: 'Lumbini Province',
    population: '50,000+',
  },

  // Blue Group
  {
    id: 'bhaktapur',
    name: 'Bhaktapur',
    nameNepali: 'भक्तपुर',
    group: 'blue',
    price: 26000,
    rent: 2200,
    houseRent: [11000, 33000, 80000, 97500, 150000],
    houseCost: 30000,
    hotelCost: 30000,
    mortgage: 13000,
    description: 'The medieval city of devotees, a UNESCO World Heritage Site with stunning Newari architecture.',
    province: 'Bagmati Province',
    population: '100,000+',
  },
  {
    id: 'kirtipur',
    name: 'Kirtipur',
    nameNepali: 'कीर्तिपुर',
    group: 'blue',
    price: 26000,
    rent: 2200,
    houseRent: [11000, 33000, 80000, 97500, 150000],
    houseCost: 30000,
    hotelCost: 30000,
    mortgage: 13000,
    description: 'An ancient hilltop city near Kathmandu, home to Tribhuvan University.',
    province: 'Bagmati Province',
    population: '70,000+',
  },
  {
    id: 'lalitpur',
    name: 'Lalitpur',
    nameNepali: 'ललितपुर',
    group: 'blue',
    price: 28000,
    rent: 2400,
    houseRent: [12000, 36000, 85000, 102500, 160000],
    houseCost: 30000,
    hotelCost: 30000,
    mortgage: 14000,
    description: 'The city of fine arts, known for its exquisite Newari craftsmanship and Patan Durbar Square.',
    province: 'Bagmati Province',
    population: '320,000+',
  },

  // Purple Group
  {
    id: 'pokhara',
    name: 'Pokhara',
    nameNepali: 'पोखरा',
    group: 'purple',
    price: 30000,
    rent: 2600,
    houseRent: [13000, 39000, 90000, 110000, 170000],
    houseCost: 35000,
    hotelCost: 35000,
    mortgage: 15000,
    description: 'The tourism capital of Nepal, nestled beside Phewa Lake with views of the Annapurna range.',
    province: 'Gandaki Province',
    population: '400,000+',
  },
  {
    id: 'gorkha',
    name: 'Gorkha',
    nameNepali: 'गोरखा',
    group: 'purple',
    price: 30000,
    rent: 2600,
    houseRent: [13000, 39000, 90000, 110000, 170000],
    houseCost: 35000,
    hotelCost: 35000,
    mortgage: 15000,
    description: 'The birthplace of the Shah dynasty and origin of the Gurkha warriors, a historic hill city.',
    province: 'Gandaki Province',
    population: '40,000+',
  },
  {
    id: 'chitwan',
    name: 'Chitwan',
    nameNepali: 'चितवन',
    group: 'purple',
    price: 32000,
    rent: 2800,
    houseRent: [14000, 42000, 95000, 115000, 180000],
    houseCost: 35000,
    hotelCost: 35000,
    mortgage: 16000,
    description: 'Home to the famous Chitwan National Park, a UNESCO World Heritage Site and wildlife haven.',
    province: 'Bagmati Province',
    population: '580,000+',
  },

  // Pink Group (most expensive)
  {
    id: 'patan',
    name: 'Patan',
    nameNepali: 'पाटन',
    group: 'pink',
    price: 35000,
    rent: 3500,
    houseRent: [17500, 50000, 110000, 130000, 200000],
    houseCost: 40000,
    hotelCost: 40000,
    mortgage: 17500,
    description: 'The ancient city of beauty, renowned for its metalwork, Buddhist monasteries, and Durbar Square.',
    province: 'Bagmati Province',
    population: '320,000+',
  },
  {
    id: 'kathmandu',
    name: 'Kathmandu',
    nameNepali: 'काठमाडौं',
    group: 'pink',
    price: 40000,
    rent: 5000,
    houseRent: [20000, 60000, 140000, 170000, 250000],
    houseCost: 40000,
    hotelCost: 40000,
    mortgage: 20000,
    description: 'The capital and largest city of Nepal, the political, economic, and cultural heart of the nation.',
    province: 'Bagmati Province',
    population: '1,000,000+',
  },
];

export const RAILROADS = [
  { id: 'tia', name: 'TIA Airport', nameNepali: 'त्रिभुवन विमानस्थल', price: 20000, rent: 2500 },
  { id: 'gandaki', name: 'Gandaki Express', nameNepali: 'गण्डकी एक्सप्रेस', price: 20000, rent: 2500 },
  { id: 'karnali', name: 'Karnali Express', nameNepali: 'कर्णाली एक्सप्रेस', price: 20000, rent: 2500 },
  { id: 'bagmati', name: 'Bagmati Express', nameNepali: 'बागमती एक्सप्रेस', price: 20000, rent: 2500 },
];

export const UTILITIES = [
  { id: 'electricity', name: 'Electricity Company', nameNepali: 'विद्युत कम्पनी', price: 15000 },
  { id: 'water', name: 'Water Works', nameNepali: 'जल सेवा', price: 15000 },
];

export const formatRs = (amount: number) =>
  `Rs. ${amount.toLocaleString('en-IN')}`;
