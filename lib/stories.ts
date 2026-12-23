export type Story = { title: string; image: string; href?: string };

// Placeholder stories. Give a story an href and its card becomes a link.
const story = (title: string): Story => ({
  title,
  image: `/stories/${title.toLowerCase().replaceAll(' ', '-')}.webp`,
});

export const TOP = ['Claude', 'OpenAI', 'Gemini', 'JP Morgan'].map(story);

export const MORE = [
  'Nvidia', 'Apple', 'Microsoft', 'Amazon', 'Meta', 'Tesla',
  'Samsung', 'Goldman Sachs', 'Visa', 'Stripe', 'Shopify', 'Spotify',
].map(story);

export const REST = [
  'Toyota', 'Siemens', 'Novartis', 'Pfizer', 'Airbus', 'Boeing', 'Sony', 'Intel',
  'Adobe', 'Salesforce', 'Netflix', 'Airbnb', 'Uber', 'BlackRock', 'Nestle', 'Unilever',
  'Volvo', 'Ikea', 'Nokia', 'Ericsson', 'Bayer', 'Roche', 'Maersk', 'Philips',
].map(story);
