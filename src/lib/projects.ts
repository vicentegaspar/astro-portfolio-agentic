/**
 * Shared project data logic - used by API and server-rendered pages.
 * Pass D1 database when available; returns fallback when not.
 */

export interface Project {
  id: number;
  title: string;
  description: string;
  href: string;
  tags: string[];
}

const FALLBACK_PROJECTS: Project[] = [
  { id: 1, title: 'Astro Portfolio', description: 'This very site. Built with Astro, deployed on Cloudflare Workers.', tags: ['Astro', 'Cloudflare', 'TypeScript'], href: '/' },
  { id: 2, title: 'Server Functions', description: 'API routes running at the edge with Cloudflare bindings.', tags: ['Server', 'Edge', 'API'], href: '/api/hello' },
  { id: 3, title: 'D1 Database', description: 'SQLite at the edge. Projects stored in Cloudflare D1.', tags: ['D1', 'SQL', 'Database'], href: '#' },
];

interface D1Like {
  prepare(query: string): {
    bind(...args: unknown[]): { all(): Promise<{ results: unknown[] }> };
    all(): Promise<{ results: unknown[] }>;
  };
}

export async function getProjects(db: D1Like | null | undefined): Promise<{ projects: Project[]; source: 'd1' | 'fallback' }> {
  if (!db) {
    return { projects: FALLBACK_PROJECTS, source: 'fallback' };
  }

  try {
    const projectsResult = await db
      .prepare(
        `SELECT p.id, p.title, p.description, p.href
         FROM projects p
         ORDER BY p.sort_order ASC, p.id ASC`
      )
      .all();

    const projects = projectsResult.results as { id: number; title: string; description: string; href: string }[];

    const projectsWithTags = await Promise.all(
      projects.map(async (p) => {
        const tagsResult = await db
          .prepare(
            `SELECT t.name FROM tags t
             JOIN project_tags pt ON pt.tag_id = t.id
             WHERE pt.project_id = ?`
          )
          .bind(p.id)
          .all();
        const tags = (tagsResult.results as { name: string }[]).map((r) => r.name);
        return { ...p, tags };
      })
    );

    return { projects: projectsWithTags, source: 'd1' };
  } catch (err) {
    console.error('[lib/projects] D1 error:', err);
    return { projects: FALLBACK_PROJECTS, source: 'fallback' };
  }
}
