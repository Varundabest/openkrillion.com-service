// Vercel entry point. Static files in public/ are served by Vercel's CDN first;
// every other path is rewritten here (see vercel.json) and handled by the
// unchanged Cloudflare Worker logic in src/worker.mjs.
import worker from '../src/worker.mjs';
import { databaseFromEnv } from '../src/libsql-d1.mjs';

const notFound = { fetch: async () => new Response('Not found.', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }) };

async function handle(request) {
  const url = new URL(request.url);
  let DB = null;
  try { DB = await databaseFromEnv(); } catch (e) { console.error('Database connection failed:', e.message); }
  if (!DB && url.pathname.startsWith('/api/')) {
    return Response.json({ error: 'The game database is not connected. Add a Turso database to this Vercel project (Storage tab) and redeploy.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
  const env = { REFERENCE_SYNC: 'false', LOCAL_DEVELOPMENT: 'false', ...process.env, DB, ASSETS: notFound };
  // Daily Vercel cron (vercel.json): load today's puzzle so the reference sync runs just after midnight Eastern.
  if (url.pathname === '/api/cron') {
    if (process.env.CRON_SECRET && request.headers.get('Authorization') !== `Bearer ${process.env.CRON_SECRET}`) return new Response('Not found.', { status: 404 });
    const today = await (await worker.fetch(new Request(new URL('/api/today', url)), env, { waitUntil() {} })).json();
    return Response.json({ date: today.date, synced: !today.sample, source: today.source }, { headers: { 'Cache-Control': 'no-store' } });
  }
  return worker.fetch(request, env, { waitUntil() {} });
}

export const GET = handle, HEAD = handle, POST = handle, PUT = handle, PATCH = handle, DELETE = handle, OPTIONS = handle;
