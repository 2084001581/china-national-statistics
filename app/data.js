// China in Numbers: every figure the site shows lives here, so the pages need no network request.
// Values are the published headline figures of China's National Bureau of Statistics (NBS) annual
// communiques, rounded for display; the year each figure belongs to is kept beside it in the tables
// and in the "About the data" section. Where a series is a long run, the values are the NBS figures
// for those years, rounded to the precision shown.

export const META = {
  country: 'China',
  siteName: 'China in Numbers',
  tagline: 'A national statistics explorer: population, economy, jobs, prices, trade and the provinces.',
  latestYear: 2024,
  source: 'National Bureau of Statistics of China, Statistical Communique 2024 (published Feb 2025); earlier years from the communiques of those years. Figures rounded for display.',
};

// Headline indicators for the latest year (2024 unless a year is given in the note).
export const HEADLINES = [
  { label: 'Population', value: '1,408.3 m', note: 'end of 2024, down 1.4 m in the year' },
  { label: 'GDP', value: 'CNY 134.9 tn', note: '2024, up 5.0% in real terms' },
  { label: 'GDP per person', value: 'CNY 95,749', note: '2024, about USD 13,400' },
  { label: 'People in work', value: '734.4 m', note: 'end of 2024, 64.5% of them in towns' },
  { label: 'Urban share', value: '67.0%', note: 'of the population, end of 2024' },
  { label: 'Goods trade', value: 'CNY 43.85 tn', note: '2024 exports plus imports' },
  { label: 'Disposable income', value: 'CNY 41,314', note: 'per person in 2024, up 5.3%' },
  { label: 'Consumer prices', value: '+0.2%', note: 'CPI change across 2024' },
];

// GDP, CNY trillion, current prices, and real growth, percent.
export const GDP_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const GDP_TN = [68.9, 74.6, 83.2, 91.9, 98.7, 101.6, 114.9, 120.5, 126.1, 134.9];
export const GDP_GROWTH = [7.0, 6.8, 6.9, 6.7, 6.0, 2.2, 8.4, 3.0, 5.2, 5.0];

// GDP by sector, 2024, CNY trillion and share of GDP.
export const SECTORS_2024 = [
  { name: 'Farming, forestry & fishing', value: 9.14, share: 6.8, color: '#3e9b4f' },
  { name: 'Industry & construction', value: 49.22, share: 36.5, color: '#2563eb' },
  { name: 'Services', value: 76.56, share: 56.7, color: '#e8833a' },
];

// Population, millions at year end.
export const POP_YEARS = [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const POP_M = [1367.8, 1374.6, 1382.7, 1390.1, 1395.4, 1400.1, 1411.8, 1412.6, 1411.8, 1409.7, 1408.3];

// Urban share of the population, percent at year end.
export const URBAN_YEARS = [2014, 2016, 2018, 2020, 2022, 2024];
export const URBAN_PCT = [54.8, 57.4, 59.6, 63.9, 65.2, 67.0];

// Age structure, end of 2024, millions and share.
export const AGE_2024 = [
  { name: 'Age 0-15', value: 240.0, share: 17.1, color: '#38bdf8' },
  { name: 'Age 16-59', value: 858.0, share: 60.9, color: '#2563eb' },
  { name: 'Age 60 and over', value: 310.3, share: 22.0, color: '#e8833a' },
];

// Births and deaths, millions per year.
export const VITAL_YEARS = [2016, 2018, 2020, 2021, 2022, 2023, 2024];
export const BIRTHS_M = [17.9, 15.2, 12.0, 10.6, 9.6, 9.0, 9.5];
export const DEATHS_M = [9.8, 9.9, 10.0, 10.1, 10.4, 11.1, 10.9];

// Work and pay.
export const WORK_2024 = [
  { label: 'Total employed', value: '734.39 m', note: 'end of 2024' },
  { label: 'Employed in towns and cities', value: '473.45 m', note: '64.5% of all employed' },
  { label: 'New urban jobs created', value: '12.56 m', note: 'during 2024' },
  { label: 'Surveyed urban unemployment', value: '5.1%', note: 'average across 2024' },
  { label: 'Disposable income per person', value: 'CNY 41,314', note: '2024, up 5.3% on the year' },
  { label: 'Disposable income, urban', value: 'CNY 54,188', note: '2024' },
  { label: 'Disposable income, rural', value: 'CNY 23,119', note: '2024' },
  { label: 'Median disposable income', value: 'CNY 34,707', note: 'per person, 2024' },
];

// Domestic demand, 2024.
export const DEMAND_2024 = [
  { label: 'Retail sales of consumer goods', value: 'CNY 48.79 tn', note: 'up 3.5% in 2024' },
  { label: 'Online retail sales', value: 'CNY 15.52 tn', note: 'up 7.2% in 2024' },
  { label: 'Fixed-asset investment', value: 'CNY 51.44 tn', note: 'up 3.1% in 2024' },
  { label: 'Industrial value added', value: 'up 5.8%', note: 'firms above the size threshold, 2024' },
  { label: 'Services value added', value: 'up 5.0%', note: '2024' },
  { label: 'Grain output', value: '706.5 m tonnes', note: '2024, a record harvest' },
];

// Goods trade, CNY trillion.
export const TRADE_YEARS = [2015, 2017, 2019, 2020, 2021, 2022, 2023, 2024];
export const EXPORTS_TN = [14.1, 15.3, 17.2, 17.9, 21.7, 23.7, 23.8, 25.5];
export const IMPORTS_TN = [10.5, 12.5, 14.3, 14.2, 17.4, 18.1, 17.9, 18.4];

// Prices, percent change on the year before.
export const PRICE_YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
export const CPI_PCT = [2.9, 2.5, 0.9, 2.0, 0.2, 0.2];
export const PPI_PCT = [-0.3, -1.8, 8.1, 4.1, -3.0, -2.2];

// The provinces and province-level cities/regions, 2024. gdp: CNY trillion. pop: millions, resident.
// perCapita: CNY thousand per person, computed as gdp / pop and rounded.
export const PROVINCES = [
  { name: 'Guangdong', gdp: 14.16, pop: 127.8, note: 'Largest provincial economy since 1989; Shenzhen and Guangzhou.' },
  { name: 'Jiangsu', gdp: 13.70, pop: 85.3, note: 'Manufacturing belt north of the Yangtze delta.' },
  { name: 'Shandong', gdp: 9.86, pop: 100.8, note: 'Second most populous province; ports and heavy industry.' },
  { name: 'Zhejiang', gdp: 9.01, pop: 66.7, note: 'Private enterprise and e-commerce, home to Hangzhou.' },
  { name: 'Sichuan', gdp: 6.47, pop: 83.7, note: 'The west\'s largest economy, centred on Chengdu.' },
  { name: 'Henan', gdp: 6.36, pop: 97.9, note: 'Central plains; a major food and logistics base.' },
  { name: 'Hubei', gdp: 6.00, pop: 58.3, note: 'Wuhan, a river and rail crossroads.' },
  { name: 'Fujian', gdp: 5.78, pop: 41.9, note: 'Coastal trade province facing Taiwan.' },
  { name: 'Shanghai', gdp: 5.39, pop: 24.8, note: 'Finance and shipping centre; highest GDP per person here.' },
  { name: 'Hunan', gdp: 5.32, pop: 65.4, note: 'Machinery and media, centred on Changsha.' },
  { name: 'Anhui', gdp: 5.06, pop: 61.2, note: 'Fast-growing member of the Yangtze delta group.' },
  { name: 'Beijing', gdp: 4.98, pop: 21.9, note: 'The capital; technology and headquarters economy.' },
  { name: 'Hebei', gdp: 4.75, pop: 73.8, note: 'Steel and the region around the capital.' },
  { name: 'Shaanxi', gdp: 3.55, pop: 39.5, note: 'Xi\'an; energy, aerospace and universities.' },
  { name: 'Jiangxi', gdp: 3.42, pop: 45.0, note: 'Copper, ceramics and new-energy supply chains.' },
  { name: 'Liaoning', gdp: 3.26, pop: 41.6, note: 'Northeast heavy industry, now restructuring.' },
  { name: 'Chongqing', gdp: 3.21, pop: 32.0, note: 'Mountain city; cars, laptops and river shipping.' },
  { name: 'Yunnan', gdp: 3.15, pop: 46.7, note: 'Tourism, tobacco, coffee and hydropower.' },
  { name: 'Guangxi', gdp: 2.86, pop: 50.1, note: 'Gateway to Southeast Asia, sugar and aluminium.' },
  { name: 'Shanxi', gdp: 2.55, pop: 34.5, note: 'Coal heartland moving into new energy.' },
];

// Series the Explorer page can chart. unit is shown on the axis and in the table.
export const EXPLORER = [
  { id: 'gdp', label: 'GDP (CNY trillion)', years: GDP_YEARS, values: GDP_TN, color: '#2563eb' },
  { id: 'growth', label: 'Real GDP growth (%)', years: GDP_YEARS, values: GDP_GROWTH, color: '#3e9b4f' },
  { id: 'pop', label: 'Population (millions)', years: POP_YEARS, values: POP_M, color: '#7c3aed' },
  { id: 'urban', label: 'Urban share of population (%)', years: URBAN_YEARS, values: URBAN_PCT, color: '#e8833a' },
  { id: 'exports', label: 'Goods exports (CNY trillion)', years: TRADE_YEARS, values: EXPORTS_TN, color: '#0e7490' },
  { id: 'cpi', label: 'Consumer price change (%)', years: PRICE_YEARS, values: CPI_PCT, color: '#be3455' },
];
