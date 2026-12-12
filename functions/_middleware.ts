import { securityHeaders } from '../lib/security-headers';

/**
 * Runs before every Function (/api/*, the "/" language redirect): public/_headers
 * only covers static files, so the security headers are added here. Pages' default
 * "Access-Control-Allow-Origin: *" is dropped: the API is only called by the site.
 */
export const onRequest = async ({ next }: { next: () => Promise<Response> }) => {
  const res = await next();
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(securityHeaders)) out.headers.set(k, v);
  out.headers.delete('Access-Control-Allow-Origin');
  return out;
};
