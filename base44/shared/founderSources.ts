// ── THE ONE PAGE THAT ESCAPED THE CHECK ─────────────────────────────────────────
// Every wire entry, solution and action has its source opened by climateCheckLinks and the
// answer written into ClimateLinkCheck, in public. The founder page's figures were a plain
// array in the browser: twenty-five addresses printed with an arrow, none of them ever
// knocked on, and a header claiming they had been "checked".
//
// They are here as their own list so the checker can walk them like everything else. The
// ids match the figures' own ids on the page, so a check row can be walked back to the
// sentence it supports. If a figure's address is ever changed, its row simply stops
// matching and the page prints no state for it rather than a stale one.
export type FounderSource = { id: string; title: string; source: string; url: string };

export const FOUNDER_SOURCES: FounderSource[] = [
  // The world's totals.
  {
    id: 'heating',
    title: 'The heat is already here.',
    source: 'WMO · State of the Climate Update · 9 November 2026',
    url: 'https://wmo.int/news/media-centre/state-of-climate-2026-gives-new-meaning-phrase-charts',
  },
  {
    id: 'poverty',
    title: 'Living in extreme poverty.',
    source: 'World Bank · Poverty, Prosperity and Planet Report 2026',
    url: 'https://www.worldbank.org/en/publication/poverty-prosperity-and-planet',
  },
  {
    id: 'hunger',
    title: 'Facing hunger.',
    source: 'FAO, IFAD, UNICEF, WFP & WHO · SOFI · 21 July 2026',
    url: 'https://www.who.int/news/item/21-07-2026-un-report--global-hunger-levels-ease-for-third-consecutive-year-as-regional-disparities-persist',
  },
  {
    id: 'water',
    title: 'Without safely managed drinking water.',
    source: 'WHO · Drinking-water · 19 November 2026',
    url: 'https://www.who.int/news-room/fact-sheets/detail/drinking-water',
  },
  {
    id: 'pledges',
    title: 'Promises are still not enough.',
    source: 'UNEP · Emissions Gap Report 2026',
    url: 'https://www.unep.org/en/publications/report/emissions-gap-report-2026',
  },

  // The two largest countries.
  {
    id: 'china',
    title: 'China · the largest emitter there is.',
    source: 'Global Carbon Budget 2025 · Global Carbon Project',
    url: 'https://globalcarbonbudget.org/',
  },
  {
    id: 'india',
    title: 'India · the harm inside the border.',
    source: 'State of Global Air 2024 · Health Effects Institute',
    url: 'https://www.stateofglobalair.org/',
  },

  // The wars.
  {
    id: 'global',
    title: 'The whole list, before it is split by country.',
    source: 'UN OCHA · Global Humanitarian Overview 2026',
    url: 'https://humanitarianaction.info/document/global-humanitarian-overview-2026/article/glance-17',
  },
  {
    id: 'civilians',
    title: 'Killed in conflict in nine months.',
    source: 'UN OCHA · Global Humanitarian Overview 2026 · Trends',
    url: 'https://humanitarianaction.info/document/global-humanitarian-overview-2026/article/trends-crises-and-needs-world-breaking-point',
  },
  {
    id: 'sudan',
    title: 'Sudan · the largest caseload in the world.',
    source: 'UN OCHA · Global Humanitarian Overview 2026 · Sudan',
    url: 'https://humanitarianaction.info/document/global-humanitarian-overview-2026/article/sudan-4',
  },
  {
    id: 'yemen',
    title: 'Yemen · 65% of the population.',
    source: 'UN OCHA · Global Humanitarian Overview 2026 · Yemen',
    url: 'https://humanitarianaction.info/document/global-humanitarian-overview-2026/article/yemen-4',
  },
  {
    id: 'afghanistan',
    title: 'Afghanistan · 45% of the population.',
    source: 'UN OCHA · Afghanistan · 2026 response overview',
    url: 'https://www.unocha.org/afghanistan',
  },
  {
    id: 'syria',
    title: 'Syria · about 70% of the population.',
    source: 'UN OCHA · Global Humanitarian Overview 2026 · Syrian Arab Republic',
    url: 'https://humanitarianaction.info/document/global-humanitarian-overview-2026/article/syrian-arab-republic-4',
  },
  {
    id: 'congo',
    title: 'Democratic Republic of the Congo · conflict in the east.',
    source: 'UN OCHA · Global Humanitarian Overview 2026 · DRC',
    url: 'https://humanitarianaction.info/document/global-humanitarian-overview-2026/article/democratic-republic-congo-4',
  },
  {
    id: 'ukraine',
    title: 'Ukraine · a war that reaches past the front line.',
    source: 'UN OCHA · Global Humanitarian Overview 2026 · Ukraine',
    url: 'https://humanitarianaction.info/document/global-humanitarian-overview-2026/article/ukraine-4',
  },
  {
    id: 'palestine',
    title: 'Palestine · life-saving assistance.',
    source: 'UN OCHA oPt · Flash Appeal 2026 · and GHO 2026',
    url: 'https://www.ochaopt.org/content/flash-appeal-occupied-palestinian-territory-2026',
  },

  // Poverty, including the wealthiest economy on earth.
  {
    id: 'near-poor',
    title: 'Below $8.30 a day.',
    source: 'World Bank · Poverty, Prosperity and Planet Report 2026',
    url: 'https://www.worldbank.org/en/publication/poverty-prosperity-and-planet',
  },
  {
    id: 'us-poverty',
    title: 'In poverty in the United States.',
    source: 'US Census Bureau · Income, Poverty and Health Insurance · 2024',
    url: 'https://www.census.gov/newsroom/press-releases/2025/income-poverty-health-insurance-coverage.html',
  },
  {
    id: 'us-food',
    title: 'Food insecure in America.',
    source: 'USDA Economic Research Service · Household Food Security in the US · 2024',
    url: 'https://ers.usda.gov/publications/pub-details?pubid=113622',
  },
  {
    id: 'school',
    title: 'Out of school.',
    source: 'UNESCO · Out-of-school rates and population · 2024',
    url: 'https://www.unesco.org/en/education/view/outofschool',
  },

  // The women and girls.
  {
    id: 'vaw',
    title: 'Beaten or sexually violated, in their lifetime.',
    source: 'WHO · Violence against women estimates · 19 November 2025',
    url: 'https://www.who.int/news/item/19-11-2025-lifetime-toll--840-million-women-faced-partner-or-sexual-violence',
  },
  {
    id: 'femicide',
    title: 'Killed by a partner or relative in 2025.',
    source: 'UNODC & UN Women · Femicides in 2025 · 24 November 2026',
    url: 'https://www.unodc.org/unodc/en/press/releases/2026/November/five-women-killed-every-hour-by-a-partner-or-close-relative-in-2025.html',
  },
  {
    id: 'maternal',
    title: 'Died in pregnancy or childbirth, 2023.',
    source: 'WHO, UNICEF, UNFPA, World Bank & UNDESA · Trends in Maternal Mortality · 2025',
    url: 'https://www.who.int/news-room/fact-sheets/detail/maternal-mortality',
  },

  // What the money bought instead.
  {
    id: 'military',
    title: 'Eighty-two times the entire humanitarian appeal.',
    source: 'SIPRI · Trends in World Military Expenditure · 28 April 2025',
    url: 'https://www.sipri.org/publications/2025/sipri-fact-sheets/trends-world-military-expenditure-2024',
  },
  {
    id: 'waste',
    title: 'A fifth of the food, thrown away.',
    source: 'UNEP · Food Waste Index Report 2024',
    url: 'https://www.unep.org/en/news-and-stories/press-release/world-squanders-over-1-billion-meals-day-un-report',
  },
];