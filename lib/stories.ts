export type Story = { title: string; logo: string; href?: string };

// Placeholder stories. Give a story an href and its card becomes a link.
const story = (title: string): Story => ({
  title,
  logo: `/logos/${title.toLowerCase().replaceAll(' ', '-')}.svg`,
});

/** The four main stories. */
export const MAIN = ['Claude', 'OpenAI', 'Gemini', 'JP Morgan'].map(story);

/** Rows of four above the calendar. */
export const BEFORE = [
  'Nvidia', 'Apple', 'Microsoft', 'Amazon',
  'Meta', 'Tesla', 'Samsung', 'Goldman Sachs',
  'Visa', 'Stripe', 'Shopify', 'Spotify',
].map(story);

/** Rows of four below the calendar. */
export const AFTER = [
  'Toyota', 'Siemens', 'Novartis', 'Pfizer',
  'Airbus', 'Boeing', 'Sony', 'Intel',
  'Adobe', 'Salesforce', 'Netflix', 'Airbnb',
  'Uber', 'BlackRock', 'Nike', 'Unilever',
  'Volvo', 'Ikea', 'Nokia', 'Ericsson',
  'Mastercard', 'Roche', 'FedEx', 'PayPal',
].map(story);
