-- Portfolio D1 schema
-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  href TEXT DEFAULT '#',
  sort_order INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

-- Project tags (many-to-many)
CREATE TABLE IF NOT EXISTS tags (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS project_tags (
  project_id INTEGER NOT NULL,
  tag_id INTEGER NOT NULL,
  PRIMARY KEY (project_id, tag_id),
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

-- Seed data
INSERT INTO projects (title, description, href, sort_order) VALUES
  ('Astro Portfolio', 'This very site. Built with Astro, deployed on Cloudflare Workers. Demonstrates server output, D1 database, and adapter configuration.', '/', 1),
  ('Server Functions', 'API routes and form actions running at the edge. Uses Astro server endpoints with Cloudflare bindings.', '/api/hello', 2),
  ('D1 Database', 'SQLite at the edge. Projects are stored in Cloudflare D1 and served via server-rendered pages.', '#', 3);

INSERT INTO tags (name) VALUES ('Astro'), ('Cloudflare'), ('TypeScript'), ('Server'), ('Edge'), ('API'), ('D1'), ('SQL'), ('Database');

INSERT INTO project_tags (project_id, tag_id) VALUES
  (1, 1), (1, 2), (1, 3),
  (2, 4), (2, 5), (2, 6),
  (3, 7), (3, 8), (3, 9);
