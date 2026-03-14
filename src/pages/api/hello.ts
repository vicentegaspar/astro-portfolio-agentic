/**
 * Placeholder API route - demonstrates Astro server endpoints.
 * When D1/KV are configured, this can be extended to use Cloudflare bindings.
 *
 * Usage: GET /api/hello
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({
      message: 'Hello from Astro + Cloudflare!',
      timestamp: new Date().toISOString(),
      note: 'Server functions and D1 database will be implemented here.',
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};
