import type { NextConfig } from 'next';

// Static export served by Cloudflare Pages; the API lives in /functions.
// Paid downloads: the page asks /api/config at load time (the Functions' own
// environment decides). This build-time flag is only the starting value, and
// the answer in local development, where checkout is simulated.
const paymentsEnabled =
  process.env.NODE_ENV !== 'production' ||
  Boolean(process.env.POLAR_ACCESS_TOKEN && (process.env.POLAR_PRODUCT || process.env.POLAR_PRODUCT_TEXT));

const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  env: { NEXT_PUBLIC_PAYMENTS_ENABLED: paymentsEnabled ? '1' : '0' },
  eslint: { ignoreDuringBuilds: true },
  // lucide-react's barrel otherwise ships every icon (~220 KB) to the home page.
  experimental: { optimizePackageImports: ['lucide-react'] },
};

export default nextConfig;
