// Rigtige adresser og åbningstider, hentet fra JD Sports' egen butiksfinder
// (jdsports.dk/store-locator/all-stores/) den 14-12-2026. Koordinater er
// geokodet ud fra adresserne via OpenStreetMap Nominatim.
export const STORES = [
  {
    id: "aarhus",
    name: "JD Sports Aarhus",
    mall: "Bruuns Galleri",
    street: "M.P. Bruuns Gade 25",
    postalCode: "8000",
    city: "Aarhus",
    phone: null,
    hours: [
      { days: "Mandag-fredag", time: "10:00-20:00" },
      { days: "Lørdag-søndag", time: "10:00-18:00" },
    ],
    coordinate: { latitude: 56.149231, longitude: 10.203426 },
  },
  {
    id: "fields",
    name: "JD Sports Field's",
    mall: "Field's Shopping Center",
    street: "Arne Jacobsens Allé 12",
    postalCode: "2300",
    city: "København S",
    phone: "+45 89 87 69 96",
    hours: [{ days: "Alle dage", time: "10:00-20:00" }],
    coordinate: { latitude: 55.630999, longitude: 12.575893 },
  },
  {
    id: "stroget",
    name: "JD Sports Strøget",
    mall: null,
    street: "Frederiksberggade 1",
    postalCode: "1459",
    city: "København K",
    phone: null,
    hours: [
      { days: "Mandag-fredag", time: "10:00-19:00" },
      { days: "Lørdag", time: "10:00-18:30" },
      { days: "Søndag", time: "11:00-17:00" },
    ],
    coordinate: { latitude: 55.677691, longitude: 12.572261 },
  },
];

export function getStoreById(id) {
  return STORES.find((store) => store.id === id);
}

export function getFullAddress(store) {
  return `${store.street}, ${store.postalCode} ${store.city}`;
}
