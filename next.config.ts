import type { NextConfig } from 'next';
import { IMAGE_HOSTS } from './lib/hosts';

const config: NextConfig = {
  // Cloud workspace previews reach the dev server through this domain.
  allowedDevOrigins: ['*.vercel.run'],
  images: { remotePatterns: IMAGE_HOSTS.map((hostname) => ({ protocol: 'https', hostname })) },
};

export default config;
