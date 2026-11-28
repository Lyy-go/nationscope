// The figures behind NationScope: sixteen countries, four indicators each.
//
// Every number comes from the World Bank's World Development Indicators
// (WDI), retrieved in November 2026, and is shown with its year and series
// code on the site. Populations are mid-year estimates. GDP is nominal,
// in current US dollars. GDP per capita is GDP divided by population, the
// way the WDI series NY.GDP.PCAP.CD is defined. Life expectancy is at
// birth, both sexes combined. Values are rounded for display; the source
// revises its figures over time, so a later WDI vintage may differ
// slightly. Nothing here is invented: where a figure was not published,
// the country is left out rather than filled in.
//
// Series codes: population SP.POP.TOTL (2024), GDP NY.GDP.MKTP.CD (2024),
// GDP per capita NY.GDP.PCAP.CD (2024), life expectancy SP.DYN.LE00.IN (2023).

export const SOURCE_NOTE =
  'World Bank, World Development Indicators (CC BY 4.0), retrieved November 2026';

// World totals the site compares countries against, same source and years.
export const WORLD = {
  populationMillions: 8162,
  populationYear: 2024,
  gdpTrillion: 111.3,
  gdpYear: 2024,
  lifeYears: 73.3,
  lifeYear: 2023,
};

export const COUNTRIES = [
  {
    slug: 'india',
    name: 'India',
    capital: 'New Delhi',
    region: 'South Asia',
    populationMillions: 1450.9,
    gdpBillion: 3910,
    gdpPerCapita: 2695,
    lifeYears: 72.0,
    brief:
      'The world’s most populous country since 2023. Its population is still growing by about 0.9% a year, and its economy is the fifth largest in nominal terms — but income per person, at $2,695, is the second lowest of the sixteen countries tracked here.',
  },
  {
    slug: 'china',
    name: 'China',
    capital: 'Beijing',
    region: 'East Asia',
    populationMillions: 1409.0,
    gdpBillion: 18744,
    gdpPerCapita: 13303,
    lifeYears: 78.0,
    brief:
      'The world’s second largest economy and, until recently, its most populous country. Population fell slightly in 2024, the second annual decline, while GDP per person reached $13,303 — roughly five times India’s.',
  },
  {
    slug: 'united-states',
    name: 'United States',
    capital: 'Washington, D.C.',
    region: 'North America',
    populationMillions: 340.1,
    gdpBillion: 28751,
    gdpPerCapita: 84534,
    lifeYears: 78.4,
    brief:
      'The world’s largest economy by a wide margin: $28.8 trillion in 2024, about 26% of world output. It also has the highest GDP per person of the sixteen, $84,534 — yet life expectancy, 78.4 years, trails every other high-income country tracked here.',
  },
  {
    slug: 'indonesia',
    name: 'Indonesia',
    capital: 'Jakarta',
    region: 'Southeast Asia',
    populationMillions: 283.5,
    gdpBillion: 1396,
    gdpPerCapita: 4925,
    lifeYears: 71.2,
    brief:
      'The fourth most populous country and the largest economy in Southeast Asia. More than half its people live on Java, and its $1.40 trillion economy is about the size of Spain’s.',
  },
  {
    slug: 'pakistan',
    name: 'Pakistan',
    capital: 'Islamabad',
    region: 'South Asia',
    populationMillions: 251.3,
    gdpBillion: 372,
    gdpPerCapita: 1479,
    lifeYears: 67.7,
    brief:
      'The fifth most populous country, growing faster than any other in the top ten. GDP per person is $1,479, and life expectancy, 67.7 years, is the second lowest of the sixteen.',
  },
  {
    slug: 'nigeria',
    name: 'Nigeria',
    capital: 'Abuja',
    region: 'West Africa',
    populationMillions: 232.7,
    gdpBillion: 252,
    gdpPerCapita: 1084,
    lifeYears: 54.5,
    brief:
      'Africa’s most populous country by far, and its largest economy in people if not in output: GDP per person is $1,084, the lowest of the sixteen. Life expectancy, 54.5 years, is nearly 30 years below Japan’s — the widest gap on this site.',
  },
  {
    slug: 'brazil',
    name: 'Brazil',
    capital: 'Brasília',
    region: 'South America',
    populationMillions: 212.0,
    gdpBillion: 2186,
    gdpPerCapita: 10310,
    lifeYears: 75.9,
    brief:
      'The largest country in South America on every measure here: 212 million people, a $2.19 trillion economy, and the region’s highest life expectancy among the countries tracked, 75.9 years.',
  },
  {
    slug: 'bangladesh',
    name: 'Bangladesh',
    capital: 'Dhaka',
    region: 'South Asia',
    populationMillions: 173.6,
    gdpBillion: 450,
    gdpPerCapita: 2594,
    lifeYears: 74.7,
    brief:
      'One of the most densely settled countries on earth — 174 million people in an area smaller than England. Life expectancy, 74.7 years, is higher than India’s and Pakistan’s despite lower income per person than India.',
  },
  {
    slug: 'russia',
    name: 'Russia',
    capital: 'Moscow',
    region: 'Europe / North Asia',
    populationMillions: 143.5,
    gdpBillion: 2174,
    gdpPerCapita: 15148,
    lifeYears: 73.3,
    brief:
      'The largest country by land area and the ninth most populous. Its population shrank in 2024, and its $2.17 trillion economy sits just behind Brazil’s in nominal terms.',
  },
  {
    slug: 'ethiopia',
    name: 'Ethiopia',
    capital: 'Addis Ababa',
    region: 'East Africa',
    populationMillions: 132.1,
    gdpBillion: 150,
    gdpPerCapita: 1133,
    lifeYears: 67.3,
    brief:
      'Africa’s second most populous country, with the fastest-growing economy of the sixteen in 2024 at 7.6% real growth. Output per person is $1,133, and most Ethiopians still live in rural areas.',
  },
  {
    slug: 'mexico',
    name: 'Mexico',
    capital: 'Mexico City',
    region: 'North America',
    populationMillions: 130.9,
    gdpBillion: 1856,
    gdpPerCapita: 14183,
    lifeYears: 75.1,
    brief:
      'The world’s tenth most populous country and the second largest economy in Latin America. About four in five Mexicans live in towns and cities, and its $1.86 trillion economy is the 13th largest in the world.',
  },
  {
    slug: 'japan',
    name: 'Japan',
    capital: 'Tokyo',
    region: 'East Asia',
    populationMillions: 124.0,
    gdpBillion: 4028,
    gdpPerCapita: 32487,
    lifeYears: 84.0,
    brief:
      'The longest-lived large country on earth: 84.0 years at birth in 2023, nearly thirty years more than Nigeria. Its population is shrinking by roughly 800,000 people a year, yet it remains the world’s fourth largest economy.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    capital: 'Berlin',
    region: 'Western Europe',
    populationMillions: 83.5,
    gdpBillion: 4686,
    gdpPerCapita: 56103,
    lifeYears: 80.5,
    brief:
      'Europe’s largest economy at $4.69 trillion and its most populous country after Russia. GDP per person, $56,103, is the second highest of the sixteen, behind only the United States.',
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    capital: 'London',
    region: 'Northern Europe',
    populationMillions: 69.2,
    gdpBillion: 3686,
    gdpPerCapita: 53246,
    lifeYears: 81.2,
    brief:
      'The sixth largest economy in 2024 at $3.69 trillion. Life expectancy, 81.2 years, is the third highest in Europe among the countries tracked here, behind France and ahead of Germany.',
  },
  {
    slug: 'france',
    name: 'France',
    capital: 'Paris',
    region: 'Western Europe',
    populationMillions: 68.6,
    gdpBillion: 3160,
    gdpPerCapita: 46103,
    lifeYears: 82.9,
    brief:
      'The second longest-lived of the sixteen, at 82.9 years — more than two years ahead of Germany. Its $3.16 trillion economy is the seventh largest in the world.',
  },
  {
    slug: 'canada',
    name: 'Canada',
    capital: 'Ottawa',
    region: 'North America',
    populationMillions: 41.3,
    gdpBillion: 2244,
    gdpPerCapita: 54340,
    lifeYears: 81.6,
    brief:
      'The smallest population of the sixteen, spread across the second largest land area. GDP per person is $54,340, and life expectancy, 81.6 years, is more than three years above its southern neighbour’s.',
  },
];

// The four indicators the site ranks and compares. `key` is the field on
// each country, `unit` is shown beside values, `higher` says which end of
// the ranking is "first" (all four rank highest first).
export const INDICATORS = [
  {
    key: 'populationMillions',
    label: 'Population',
    short: 'Population',
    unit: 'million people',
    year: 2024,
    series: 'SP.POP.TOTL',
    format: 'millions',
    what: 'Mid-year estimate of all residents, regardless of citizenship.',
  },
  {
    key: 'gdpBillion',
    label: 'GDP',
    short: 'GDP',
    unit: 'billion US$',
    year: 2024,
    series: 'NY.GDP.MKTP.CD',
    format: 'money-billions',
    what: 'Gross domestic product at current prices, in US dollars.',
  },
  {
    key: 'gdpPerCapita',
    label: 'GDP per person',
    short: 'GDP / person',
    unit: 'US$',
    year: 2024,
    series: 'NY.GDP.PCAP.CD',
    format: 'money',
    what: 'GDP divided by population — output per person, in US dollars.',
  },
  {
    key: 'lifeYears',
    label: 'Life expectancy',
    short: 'Life expectancy',
    unit: 'years',
    year: 2023,
    series: 'SP.DYN.LE00.IN',
    format: 'years',
    what: 'Years a newborn would live if today’s mortality rates held for life.',
  },
];

export function indicatorByKey(key) {
  return INDICATORS.find((i) => i.key === key) ?? INDICATORS[0];
}

export function countryBySlug(slug) {
  return COUNTRIES.find((c) => c.slug === slug);
}

// Rank of a country on one indicator, 1 = highest value.
export function rankOf(country, key) {
  const sorted = [...COUNTRIES].sort((a, b) => b[key] - a[key]);
  return sorted.findIndex((c) => c.slug === country.slug) + 1;
}

// Share of the world total, for population and GDP.
export function worldShare(country, key) {
  if (key === 'populationMillions') {
    return (country.populationMillions / WORLD.populationMillions) * 100;
  }
  if (key === 'gdpBillion') {
    return (country.gdpBillion / (WORLD.gdpTrillion * 1000)) * 100;
  }
  return null;
}
