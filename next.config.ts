import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/libs/I18n.ts');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // Public uploads are read straight from the Tigris content domain for their bucket.
    remotePatterns: [{ protocol: 'https', hostname: '**.t3.tigrisfiles.io' }],
  },
};

export default withNextIntl(nextConfig);
