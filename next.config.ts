import type { NextConfig } from 'next';

// Static export served by Cloudflare Pages; the only Function is the "/" language redirect.
const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  // lucide-react's barrel otherwise ships every icon (~220 KB) to the home page.
  experimental: { optimizePackageImports: ['lucide-react'] },
};

export default nextConfig;
