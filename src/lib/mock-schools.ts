// Mock Dubai schools data for development

export interface School {
  id: string;
  nameEn: string;
  nameAr: string;
  address: string;
  lat: number;
  lng: number;
  zoneId: string;
  pickupPoints: { lat: number; lng: number; label: string }[];
  dropoffPoints: { lat: number; lng: number; label: string }[];
}

export const MOCK_SCHOOLS: School[] = [
  {
    id: "ds1",
    nameEn: "GEMS Wellington International School",
    nameAr: "مدرسة جيمس ويلينغتون الدولية",
    address: "Al Sufouh 1, Dubai",
    lat: 25.1172,
    lng: 55.1833,
    zoneId: "zone-ds1",
    pickupPoints: [
      { lat: 25.1175, lng: 55.1828, label: "Main Gate" },
      { lat: 25.1169, lng: 55.1838, label: "Secondary Gate" },
    ],
    dropoffPoints: [
      { lat: 25.1175, lng: 55.1828, label: "Main Gate" },
    ],
  },
  {
    id: "ds2",
    nameEn: "Dubai College",
    nameAr: "كلية دبي",
    address: "Al Sufouh 2, Dubai",
    lat: 25.1144,
    lng: 55.1756,
    zoneId: "zone-ds2",
    pickupPoints: [
      { lat: 25.1146, lng: 55.1752, label: "North Entrance" },
    ],
    dropoffPoints: [
      { lat: 25.1146, lng: 55.1752, label: "North Entrance" },
    ],
  },
  {
    id: "ds3",
    nameEn: "Jumeirah English Speaking School",
    nameAr: "مدرسة جميرا الناطقة بالإنجليزية",
    address: "Jumeirah 1, Dubai",
    lat: 25.2089,
    lng: 55.2361,
    zoneId: "zone-ds3",
    pickupPoints: [
      { lat: 25.2092, lng: 55.2355, label: "Primary Gate" },
      { lat: 25.2086, lng: 55.2367, label: "Secondary Gate" },
    ],
    dropoffPoints: [
      { lat: 25.2092, lng: 55.2355, label: "Primary Gate" },
    ],
  },
  {
    id: "ds4",
    nameEn: "Rashid School for Boys",
    nameAr: "مدرسة راشد للبنين",
    address: "Nad Al Sheba, Dubai",
    lat: 25.1872,
    lng: 55.3822,
    zoneId: "zone-ds4",
    pickupPoints: [
      { lat: 25.1875, lng: 55.3818, label: "Main Entrance" },
    ],
    dropoffPoints: [
      { lat: 25.1875, lng: 55.3818, label: "Main Entrance" },
    ],
  },
  {
    id: "ds5",
    nameEn: "The Kindergarten Starters",
    nameAr: "روضة المبتدئين",
    address: "Jumeirah 3, Dubai",
    lat: 25.2156,
    lng: 55.2489,
    zoneId: "zone-ds5",
    pickupPoints: [
      { lat: 25.2158, lng: 55.2485, label: "Gate A" },
    ],
    dropoffPoints: [
      { lat: 25.2158, lng: 55.2485, label: "Gate A" },
    ],
  },
];
