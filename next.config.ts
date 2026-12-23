import type { NextConfig } from 'next';

const config: NextConfig = {
  // Cloud workspace previews reach the dev server through this domain.
  allowedDevOrigins: ['*.vercel.run'],
};

export default config;
