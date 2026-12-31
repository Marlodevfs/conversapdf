/**
 * Security headers of every response. Static pages get them from public/_headers
 * (Cloudflare Pages); the Functions (the "/" language redirect) from
 * functions/_middleware.ts, which uses this list. scripts/test-headers.ts checks
 * that both say the same.
 *
 * script-src keeps 'unsafe-inline': the pages are a static export, and Next writes
 * its page data as inline scripts that change with every build (no nonce without a
 * server). 'wasm-unsafe-eval' is for the PDF layout engine (WebAssembly).
 */
export const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://gc.zgo.at https://cdn.jsdelivr.net/npm/@polar-sh/checkout@0.1.15/dist/embed.global.js https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  // Voice notes and videos of an opened export, played from memory in the chat viewer.
  "media-src 'self' blob:",
  "font-src 'self' data:",
  "connect-src 'self' data: blob: https://conversapdf.goatcounter.com https://cloudflareinsights.com",
  "worker-src 'self' blob:",
  // Polar's embedded checkout is an iframe from polar.sh (buy.polar.sh for checkout links, sandbox.polar.sh in tests).
  'frame-src https://polar.sh https://buy.polar.sh https://sandbox.polar.sh',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

export const securityHeaders: Record<string, string> = {
  'Content-Security-Policy': contentSecurityPolicy,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};
