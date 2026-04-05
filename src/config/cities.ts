export interface CityOption {
  id: number;
  name: string;
  country: string;
  query: string;
}

export const cities: CityOption[] = [
  {
    id: 1,
    name: "Recife",
    country: "Brazil",
    query: "Recife,Brazil",
  },
  {
    id: 2,
    name: "Cork",
    country: "Ireland",
    query: "Cork,Ireland",
  },
  {
    id: 3,
    name: "Dallol",
    country: "Ethiopia",
    query: "Dallol,Ethiopia",
  },
  // {
  //   id: 3,
  //   name: "Beijing",
  //   country: "China",
  //   query: "Beijing,China",
  // },
  {
    id: 4,
    name: "Seoul",
    country: "South Korea",
    query: "Seoul,South Korea",
  },
  {
    id: 5,
    name: "London",
    country: "United Kingdom",
    query: "London,United Kingdom",
  },
  {
    id: 6,
    name: "Tromso",
    country: "Norway",
    query: "Tromso,Norway",
  },
];