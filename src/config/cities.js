export const CITIES = [
  { id: "paris",       name: "Paris",       geonameid: 2988507, israel: false },
  { id: "lyon",        name: "Lyon",        geonameid: 2996944, israel: false },
  { id: "marseille",   name: "Marseille",   geonameid: 2995469, israel: false },
  { id: "nice",        name: "Nice",        geonameid: 2990440, israel: false },
  { id: "strasbourg",  name: "Strasbourg",  geonameid: 2973783, israel: false },
  { id: "jerusalem",   name: "Jérusalem",   geonameid: 281184,  israel: true  },
  { id: "tel-aviv",    name: "Tel Aviv",    geonameid: 293397,  israel: true  },
  { id: "new-york",    name: "New York",    geonameid: 5128581, israel: false },
]

export function getCityById(id) {
  return CITIES.find((city) => city.id === id) ?? null
}