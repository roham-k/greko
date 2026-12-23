export type Feed = { source: string; url: string };
export type Sector = { slug: string; name: string; description: string; feeds: Feed[] };

const cnbc = (id: number): Feed => ({
  source: 'CNBC',
  url: `https://www.cnbc.com/id/${id}/device/rss/rss.html`,
});

export const SECTORS: Sector[] = [
  {
    slug: 'markets',
    name: 'Markets',
    description: 'Stocks, bonds and the companies moving them.',
    feeds: [cnbc(15839069), cnbc(10000664)],
  },
  {
    slug: 'economy',
    name: 'Economy',
    description: 'Growth, jobs, inflation and central banks.',
    feeds: [
      { source: 'BBC', url: 'https://feeds.bbci.co.uk/news/business/rss.xml' },
      { source: 'The Guardian', url: 'https://www.theguardian.com/business/rss' },
      { source: 'NPR', url: 'https://feeds.npr.org/1017/rss.xml' },
      { source: 'Federal Reserve', url: 'https://www.federalreserve.gov/feeds/press_all.xml' },
    ],
  },
  {
    slug: 'technology',
    name: 'Technology',
    description: 'Products, platforms and the people building them.',
    feeds: [
      { source: 'TechCrunch', url: 'https://techcrunch.com/feed/' },
      { source: 'BBC', url: 'https://feeds.bbci.co.uk/news/technology/rss.xml' },
      { source: 'The Guardian', url: 'https://www.theguardian.com/technology/rss' },
    ],
  },
  {
    slug: 'energy',
    name: 'Energy',
    description: 'Oil, gas, power and the move to renewables.',
    feeds: [
      cnbc(19836768),
      { source: 'The Guardian', url: 'https://www.theguardian.com/environment/energy/rss' },
    ],
  },
  {
    slug: 'health',
    name: 'Health',
    description: 'Medicine, public health and the business of care.',
    feeds: [
      cnbc(10000108),
      { source: 'BBC', url: 'https://feeds.bbci.co.uk/news/health/rss.xml' },
      { source: 'NPR', url: 'https://feeds.npr.org/1128/rss.xml' },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real estate',
    description: 'Housing, mortgages and commercial property.',
    feeds: [
      cnbc(10000115),
      { source: 'The Guardian', url: 'https://www.theguardian.com/business/realestate/rss' },
    ],
  },
  {
    slug: 'crypto',
    name: 'Crypto',
    description: 'Digital assets, exchanges and regulation.',
    feeds: [{ source: 'CoinDesk', url: 'https://www.coindesk.com/arc/outboundfeeds/rss/' }],
  },
  {
    slug: 'world',
    name: 'World',
    description: 'The events shaping everything else.',
    feeds: [{ source: 'BBC', url: 'https://feeds.bbci.co.uk/news/world/rss.xml' }],
  },
];

export const getSector = (slug: string) => SECTORS.find((s) => s.slug === slug);
