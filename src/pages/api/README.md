# API & Server Functions

This directory holds Astro server endpoints:

- **Server functions** – API routes, form actions
- **D1 database** – See `projects.ts` and `src/lib/projects.ts` for the implementation
- **KV bindings** – For caching or session storage

## Example: Using D1 (Astro 6 + Cloudflare)

```ts
import { env } from 'cloudflare:workers';

const db = env.DB;
if (db) {
  const result = await db.prepare('SELECT * FROM projects').all();
}
```

## Example: Using KV (when configured)

```ts
import { env } from 'cloudflare:workers';

const cache = env.CACHE;
await cache.put('key', 'value');
const value = await cache.get('key');
```
