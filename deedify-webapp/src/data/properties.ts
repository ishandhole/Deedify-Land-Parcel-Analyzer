export interface PropertyData {
  id: string;
  title: string;
  location: string;
  fullAddress: string;
  image: string;
  aiValuation: {
    low: number;
    mid: number;
    high: number;
  };
  pricePerFraction: number;
  totalFractions: number;
  soldFractions: number;
  reservedFractions: number;
  category: 'Agricultural' | 'Commercial' | 'Residential' | 'Industrial';
  area: string;
  description: string;
  features: string[];
  documents: {
    name: string;
    type: string;
    size: string;
    verified: boolean;
  }[];
  listingDate: string;
  targetCompletion: string;
  minimumInvestment: number;
  nftContract: string;
  tokenId: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  soilType?: string;
  waterSource?: string;
  nearbyAmenities?: string[];
}

export const mockProperties: PropertyData[] = [
  {
    id: '1',
    title: 'Premium Agricultural Plot A-17',
    location: 'Pune, Maharashtra',
    fullAddress: 'Survey No. 45/2, Village Bhosari, Pune, Maharashtra 411026',
    image: 'https://images.unsplash.com/photo-1681999735639-da9eafbb385f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBsYW5kJTIwZmFybSUyMHBsb3R8ZW58MXx8fHwxNzU4MDQ3MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    aiValuation: {
      low: 850000,
      mid: 1200000,
      high: 1650000
    },
    pricePerFraction: 12000,
    totalFractions: 100,
    soldFractions: 65,
    reservedFractions: 5,
    category: 'Agricultural',
    area: '2.5 acres',
    description: 'Prime agricultural land located in the rapidly developing Bhosari region of Pune. This plot offers excellent soil quality, water access, and strategic location near major highways. Perfect for both agricultural activities and future development potential.',
    features: [
      'Water bore well access',
      'Fertile black cotton soil',
      'Road frontage - 150 feet',
      'Electricity connection available',
      'Clear title deeds',
      'RERA approved'
    ],
    documents: [
      { name: 'Title Deed', type: 'PDF', size: '2.4 MB', verified: true },
      { name: 'Survey Settlement', type: 'PDF', size: '1.8 MB', verified: true },
      { name: 'Land Records (7/12)', type: 'PDF', size: '1.2 MB', verified: true },
      { name: 'RERA Certificate', type: 'PDF', size: '896 KB', verified: true },
      { name: 'Soil Analysis Report', type: 'PDF', size: '3.1 MB', verified: false }
    ],
    listingDate: '2025-01-10',
    targetCompletion: 'Q2 2025',
    minimumInvestment: 1,
    nftContract: '0x742d35Cc6635C0532925a3b8F20d8E4c6a5a4e45',
    tokenId: 'DEED-A17-001',
    coordinates: { lat: 18.6269, lng: 73.8553 },
    soilType: 'Black Cotton Soil',
    waterSource: 'Bore Well + Canal Water',
    nearbyAmenities: ['Pune Airport (15 km)', 'Highway Connectivity', 'Industrial Zone (5 km)']
  },
  {
    id: '2',
    title: 'Commercial Development Site B-23',
    location: 'Gurgaon, Haryana',
    fullAddress: 'Plot No. B-23, Sector 45, Gurgaon, Haryana 122003',
    image: 'https://images.unsplash.com/photo-1685266325930-ffe4937f6eb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwbGFuZCUyMHBsb3QlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTgwNDcwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    aiValuation: {
      low: 2500000,
      mid: 3200000,
      high: 4100000
    },
    pricePerFraction: 32000,
    totalFractions: 100,
    soldFractions: 42,
    reservedFractions: 3,
    category: 'Commercial',
    area: '1.8 acres',
    description: 'Premium commercial development site in the heart of Gurgaon\'s business district. This strategically located plot offers excellent connectivity to Delhi NCR, metro stations, and major corporate offices. Ideal for mixed-use development projects.',
    features: [
      'Metro connectivity (500m)',
      'Mixed-use development approved',
      'Premium location in Sector 45',
      'High commercial potential',
      'Clear title and approvals',
      'Ready for immediate development'
    ],
    documents: [
      { name: 'Commercial License', type: 'PDF', size: '1.5 MB', verified: true },
      { name: 'Building Approval', type: 'PDF', size: '2.1 MB', verified: true },
      { name: 'Zoning Certificate', type: 'PDF', size: '856 KB', verified: true },
      { name: 'Environmental Clearance', type: 'PDF', size: '1.8 MB', verified: true },
      { name: 'Fire Safety Certificate', type: 'PDF', size: '734 KB', verified: true }
    ],
    listingDate: '2025-01-08',
    targetCompletion: 'Q3 2025',
    minimumInvestment: 2,
    nftContract: '0x8f3e1a2b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f',
    tokenId: 'DEED-B23-002',
    coordinates: { lat: 28.4595, lng: 77.0266 },
    nearbyAmenities: ['Cyber City (2 km)', 'Gurgaon Metro (500m)', 'DLF Mall (1 km)', 'International Airport (15 km)']
  },
  {
    id: '3',
    title: 'Urban Development Plot C-45',
    location: 'Hyderabad, Telangana',
    fullAddress: 'Survey No. 78/3, HITEC City, Hyderabad, Telangana 500081',
    image: 'https://images.unsplash.com/photo-1638969992327-8f7740b8c859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGxhbmQlMjBkZXZlbG9wbWVudCUyMHNpdGV8ZW58MXx8fHwxNzU4MDQ3MDc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    aiValuation: {
      low: 1800000,
      mid: 2400000,
      high: 3200000
    },
    pricePerFraction: 24000,
    totalFractions: 100,
    soldFractions: 78,
    reservedFractions: 8,
    category: 'Residential',
    area: '3.2 acres',
    description: 'Prime residential development plot in the heart of HITEC City, Hyderabad\'s IT hub. This plot is surrounded by major tech parks, educational institutions, and premium residential complexes. Perfect for high-end residential development.',
    features: [
      'HITEC City proximity (1 km)',
      'IT corridor location',
      'Premium residential zone',
      'Excellent connectivity',
      'Nearby educational institutions',
      'Gated community potential'
    ],
    documents: [
      { name: 'Residential Layout Plan', type: 'PDF', size: '3.2 MB', verified: true },
      { name: 'HMDA Approval', type: 'PDF', size: '1.9 MB', verified: true },
      { name: 'Land Use Certificate', type: 'PDF', size: '1.1 MB', verified: true },
      { name: 'NOC from IT Department', type: 'PDF', size: '678 KB', verified: true },
      { name: 'Infrastructure Report', type: 'PDF', size: '2.8 MB', verified: false }
    ],
    listingDate: '2025-01-05',
    targetCompletion: 'Q4 2025',
    minimumInvestment: 1,
    nftContract: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d',
    tokenId: 'DEED-C45-003',
    coordinates: { lat: 17.4399, lng: 78.3481 },
    nearbyAmenities: ['HITEC City (1 km)', 'International Airport (25 km)', 'Tech Parks', 'Educational Institutions']
  },
  {
    id: '4',
    title: 'Industrial Zone Plot D-12',
    location: 'Chennai, Tamil Nadu',
    fullAddress: 'Plot No. D-12, Industrial Area, Ambattur, Chennai, Tamil Nadu 600058',
    image: 'https://images.unsplash.com/photo-1681999735639-da9eafbb385f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBsYW5kJTIwZmFybSUyMHBsb3R8ZW58MXx8fHwxNzU4MDQ3MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    aiValuation: {
      low: 3200000,
      mid: 4500000,
      high: 6100000
    },
    pricePerFraction: 45000,
    totalFractions: 100,
    soldFractions: 23,
    reservedFractions: 2,
    category: 'Industrial',
    area: '5.0 acres',
    description: 'Large industrial plot in Chennai\'s established industrial corridor. This plot offers excellent connectivity to ports, railway stations, and major highways. Ideal for manufacturing, warehousing, or heavy industry development.',
    features: [
      'Port connectivity (25 km)',
      'Railway freight facility',
      'Heavy industrial zone',
      'Power and water supply',
      'Environmental clearances',
      'Export-oriented location'
    ],
    documents: [
      { name: 'Industrial License', type: 'PDF', size: '2.7 MB', verified: true },
      { name: 'Pollution Control Board NOC', type: 'PDF', size: '1.4 MB', verified: true },
      { name: 'Fire Department Approval', type: 'PDF', size: '987 KB', verified: true },
      { name: 'Port Connectivity Certificate', type: 'PDF', size: '1.2 MB', verified: true },
      { name: 'Utility Infrastructure Report', type: 'PDF', size: '3.5 MB', verified: false }
    ],
    listingDate: '2025-01-12',
    targetCompletion: 'Q1 2026',
    minimumInvestment: 5,
    nftContract: '0x9e8f7d6c5b4a3928172635485960738f2e1d0c9b',
    tokenId: 'DEED-D12-004',
    coordinates: { lat: 13.0827, lng: 80.2707 },
    nearbyAmenities: ['Chennai Port (25 km)', 'Railway Freight Terminal', 'Industrial Corridor', 'Power Substation']
  },
  {
    id: '5',
    title: 'Farmland Expansion Plot E-89',
    location: 'Nashik, Maharashtra',
    fullAddress: 'Survey No. 156/4, Village Sinnar, Nashik, Maharashtra 422103',
    image: 'https://images.unsplash.com/photo-1681999735639-da9eafbb385f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBsYW5kJTIwZmFybSUyMHBsb3R8ZW58MXx8fHwxNzU4MDQ3MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    aiValuation: {
      low: 650000,
      mid: 850000,
      high: 1200000
    },
    pricePerFraction: 8500,
    totalFractions: 100,
    soldFractions: 91,
    reservedFractions: 4,
    category: 'Agricultural',
    area: '4.2 acres',
    description: 'Expansive farmland in Nashik\'s agricultural belt, known for grape cultivation and wine production. This fertile land offers excellent potential for organic farming, vineyard development, and agri-tourism projects.',
    features: [
      'Grape cultivation ready',
      'Organic farming potential',
      'Wine production zone',
      'Agri-tourism opportunity',
      'Water storage facilities',
      'Fertile alluvial soil'
    ],
    documents: [
      { name: 'Agricultural Land Certificate', type: 'PDF', size: '1.8 MB', verified: true },
      { name: 'Water Rights Document', type: 'PDF', size: '1.2 MB', verified: true },
      { name: 'Soil Fertility Report', type: 'PDF', size: '2.1 MB', verified: true },
      { name: 'Crop Suitability Analysis', type: 'PDF', size: '1.9 MB', verified: true },
      { name: 'Environmental Impact Assessment', type: 'PDF', size: '4.2 MB', verified: false }
    ],
    listingDate: '2025-01-03',
    targetCompletion: 'Q2 2025',
    minimumInvestment: 1,
    nftContract: '0x5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b',
    tokenId: 'DEED-E89-005',
    coordinates: { lat: 19.9975, lng: 73.7898 },
    soilType: 'Alluvial Soil',
    waterSource: 'Canal + Bore Well',
    nearbyAmenities: ['Nashik Wine District (10 km)', 'Agricultural Research Center', 'Cold Storage Facilities']
  },
  {
    id: '6',
    title: 'Tech Park Development F-34',
    location: 'Bangalore, Karnataka',
    fullAddress: 'Plot No. F-34, Electronic City Phase 2, Bangalore, Karnataka 560100',
    image: 'https://images.unsplash.com/photo-1685266325930-ffe4937f6eb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwbGFuZCUyMHBsb3QlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTgwNDcwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    aiValuation: {
      low: 4200000,
      mid: 5800000,
      high: 7500000
    },
    pricePerFraction: 58000,
    totalFractions: 100,
    soldFractions: 34,
    reservedFractions: 6,
    category: 'Commercial',
    area: '2.8 acres',
    description: 'Premium tech park development site in Electronic City Phase 2, Bangalore. This plot is strategically located in India\'s Silicon Valley and offers unparalleled connectivity to major IT companies, tech parks, and innovation centers.',
    features: [
      'Electronic City Phase 2 location',
      'Tech park development approved',
      'Premium IT corridor',
      'Metro connectivity (2 km)',
      'International companies nearby',
      'Innovation hub potential'
    ],
    documents: [
      { name: 'Tech Park License', type: 'PDF', size: '2.3 MB', verified: true },
      { name: 'IT Department Approval', type: 'PDF', size: '1.7 MB', verified: true },
      { name: 'Infrastructure Development Plan', type: 'PDF', size: '4.1 MB', verified: true },
      { name: 'Sustainability Certificate', type: 'PDF', size: '1.5 MB', verified: true },
      { name: 'Tech Innovation NOC', type: 'PDF', size: '892 KB', verified: false }
    ],
    listingDate: '2025-01-15',
    targetCompletion: 'Q3 2026',
    minimumInvestment: 3,
    nftContract: '0x1f2e3d4c5b6a7980819293949596979899a0b1c2',
    tokenId: 'DEED-F34-006',
    coordinates: { lat: 12.8456, lng: 77.6603 },
    nearbyAmenities: ['Electronic City (500m)', 'Bangalore Metro (2 km)', 'International Tech Parks', 'Innovation Centers']
  }
];

export const getPropertyById = (id: string): PropertyData | undefined => {
  return mockProperties.find(property => property.id === id);
};
