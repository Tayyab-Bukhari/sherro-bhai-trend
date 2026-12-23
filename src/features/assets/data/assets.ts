export type AssetId =
  | 'villa'
  | 'chopper'
  | 'jet'
  | 'car'
  | 'limo'
  | 'supercar'
  | 'convertible'
  | 'suv'
  | 'nightchopper'
  | 'redchopper'
  | 'yachtchopper'
  | 'twinrotor'
  | 'blackjet'
  | 'jumbo'
  | 'supersonic'
  | 'seaplane'
  | 'beachvilla'
  | 'chalet'
  | 'desertpalace'
  | 'penthouse';
export type AssetCategory = 'cars' | 'choppers' | 'jets' | 'villas';

export type LuxuryAsset = {
  id: AssetId;
  category: AssetCategory;
  name: string;
  description: string;
  /** Short names for the jackpot picker. */
  shortName: string;
  kind: string;
};

export const luxuryAssets: LuxuryAsset[] = [
  {
    id: 'villa',
    category: 'villas',
    name: 'Diamond & Gold Marble Villa',
    description:
      "Sherro Bhai's signature crystal palace with twin helipads and golden fountains.",
    shortName: 'Diamond Villa',
    kind: 'Gold Palace',
  },
  {
    id: 'chopper',
    category: 'choppers',
    name: '24K Gold Royal Chopper',
    description:
      "Fly above the city in Sherro's gold-plated twin-turbine helicopter.",
    shortName: '24K Gold Chopper',
    kind: 'Helicopter',
  },
  {
    id: 'jet',
    category: 'jets',
    name: 'Sherro Diamond Private Jet',
    description:
      'Supersonic white-and-gold aeroplane for worldwide VIP auction tours.',
    shortName: 'Diamond Jet',
    kind: 'Aeroplane',
  },
  {
    id: 'car',
    category: 'cars',
    name: 'White Diamond Rolls-Royce',
    description:
      "Sherro Bhai's bulletproof luxury coupe with custom gold trim.",
    shortName: 'Diamond Rolls',
    kind: 'Luxury Car',
  },
  {
    id: 'limo',
    category: 'cars',
    name: 'Midnight Royal Limousine',
    description:
      'Stretch black limousine with gold trim for red carpet arrivals.',
    shortName: 'Royal Limo',
    kind: 'Limousine',
  },
  {
    id: 'supercar',
    category: 'cars',
    name: '24K Gold Supercar',
    description:
      'Scissor doors and a full gold finish for night drives through the city.',
    shortName: 'Gold Supercar',
    kind: 'Supercar',
  },
  {
    id: 'convertible',
    category: 'cars',
    name: 'Pearl Coast Convertible',
    description: 'Open-top pearl white tourer with red leather seats.',
    shortName: 'Pearl Convertible',
    kind: 'Convertible',
  },
  {
    id: 'suv',
    category: 'cars',
    name: 'Sapphire Desert SUV',
    description: 'Royal blue armoured four-wheeler built for the dunes.',
    shortName: 'Sapphire SUV',
    kind: 'Armoured SUV',
  },
  {
    id: 'nightchopper',
    category: 'choppers',
    name: 'Black Gold Night Chopper',
    description: 'Rooftop-to-rooftop rides above the city lights.',
    shortName: 'Night Chopper',
    kind: 'Helicopter',
  },
  {
    id: 'redchopper',
    category: 'choppers',
    name: 'Ruby Mountain Chopper',
    description: 'Bright red VIP helicopter for sunrise tours over the hills.',
    shortName: 'Ruby Chopper',
    kind: 'Helicopter',
  },
  {
    id: 'yachtchopper',
    category: 'choppers',
    name: 'Yacht Deck Chopper',
    description: 'A pearl helicopter that comes with its own superyacht deck.',
    shortName: 'Yacht Chopper',
    kind: 'Yacht & Helicopter',
  },
  {
    id: 'twinrotor',
    category: 'choppers',
    name: 'Palace Twin-Rotor',
    description: 'Twin-rotor flying lounge in royal blue and gold.',
    shortName: 'Twin-Rotor',
    kind: 'Helicopter',
  },
  {
    id: 'blackjet',
    category: 'jets',
    name: 'Black Gold Business Jet',
    description: 'Red carpet boarding on a black and gold private jet.',
    shortName: 'Black Gold Jet',
    kind: 'Business Jet',
  },
  {
    id: 'jumbo',
    category: 'jets',
    name: 'Flying Palace Jumbo',
    description:
      'A whole palace above the clouds, with room for the full family.',
    shortName: 'Jumbo Palace',
    kind: 'Airliner',
  },
  {
    id: 'supersonic',
    category: 'jets',
    name: 'Silver Arrow Supersonic',
    description: 'Needle-nosed silver jet for the fastest trips.',
    shortName: 'Silver Arrow',
    kind: 'Supersonic Jet',
  },
  {
    id: 'seaplane',
    category: 'jets',
    name: 'Emerald Island Seaplane',
    description: 'Lands on the water right beside your island pier.',
    shortName: 'Island Seaplane',
    kind: 'Seaplane',
  },
  {
    id: 'beachvilla',
    category: 'villas',
    name: 'Sunset Beach Villa',
    description: 'Infinity pool and palm trees facing the sunset.',
    shortName: 'Beach Villa',
    kind: 'Beach House',
  },
  {
    id: 'chalet',
    category: 'villas',
    name: 'Snow Peak Chalet',
    description: 'Warm windows and a heated pool high in the snow.',
    shortName: 'Snow Chalet',
    kind: 'Mountain Lodge',
  },
  {
    id: 'desertpalace',
    category: 'villas',
    name: 'Golden Desert Palace',
    description: 'Domes, courtyards and fountains in the golden sands.',
    shortName: 'Desert Palace',
    kind: 'Palace',
  },
  {
    id: 'penthouse',
    category: 'villas',
    name: 'Skyline Sky Penthouse',
    description: 'Glass and gold terrace with a pool above the city.',
    shortName: 'Sky Penthouse',
    kind: 'Penthouse',
  },
];
