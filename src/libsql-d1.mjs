// A small Cloudflare D1-compatible wrapper around libSQL (Turso), so the same
// Worker code can run on Vercel. Only the D1 methods used by src/worker.mjs are
// implemented: prepare().bind().first()/all()/run(), prepare().first() and batch().
import { createClient } from '@libsql/client';
import { readFile, readdir } from 'node:fs/promises';

const toObject = (result, row) => Object.fromEntries(result.columns.map((c, i) => [c, row[i]]));

export function d1FromLibsql(client) {
  const statement = (sql, args = []) => ({
    sql, args,
    bind: (...values) => statement(sql, values),
    async first() { const r = await client.execute({ sql, args }); return r.rows.length ? toObject(r, r.rows[0]) : null; },
    async all() { const r = await client.execute({ sql, args }); return { success: true, results: r.rows.map(row => toObject(r, row)) }; },
    async run() { const r = await client.execute({ sql, args }); return { success: true, meta: { changes: r.rowsAffected } }; },
  });
  return {
    prepare: sql => statement(sql),
    async batch(statements) {
      const results = await client.batch(statements.map(s => ({ sql: s.sql, args: s.args })), 'write');
      return results.map(r => ({ success: true, meta: { changes: r.rowsAffected } }));
    },
  };
}

// Applies migrations/*.sql once per database, recording them in schema_migrations.
export async function migrate(client, dir = new URL('../migrations/', import.meta.url)) {
  await client.execute('CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)');
  const done = new Set((await client.execute('SELECT name FROM schema_migrations')).rows.map(r => r[0]));
  for (const name of (await readdir(dir)).filter(f => f.endsWith('.sql')).sort()) {
    if (done.has(name)) continue;
    try { await client.executeMultiple(await readFile(new URL(name, dir), 'utf8')); }
    catch (e) { if (!/duplicate column|already exists/i.test(e.message)) throw e; } // another instance won the race
    await client.execute({ sql: 'INSERT OR IGNORE INTO schema_migrations(name) VALUES(?)', args: [name] });
  }
}

let ready;
// Returns a migrated D1-compatible database, or null when no database is configured.
export function databaseFromEnv(env = process.env) {
  const url = env.TURSO_DATABASE_URL || env.LIBSQL_URL || env.DATABASE_URL_LIBSQL;
  if (!url) return null;
  ready ??= (async () => {
    const client = createClient({ url, authToken: env.TURSO_AUTH_TOKEN || env.LIBSQL_AUTH_TOKEN });
    await migrate(client);
    return d1FromLibsql(client);
  })().catch(e => { ready = undefined; throw e; });
  return ready;
}
