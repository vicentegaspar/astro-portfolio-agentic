/**
 * Projects API - fetches from D1 when available, falls back to static data.
 * GET /api/projects
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { getProjects } from '../../lib/projects';

export const GET: APIRoute = async () => {
  const { projects, source } = await getProjects(env.DB);
  return new Response(JSON.stringify({ projects, source }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
