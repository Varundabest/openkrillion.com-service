import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { dailySet } from '../src/worker.mjs';
import { etDate } from '../public/rules.mjs';
import { TIERS } from '../public/rules.mjs';

const dir = mkdtempSync(path.join(tmpdir(), 'ok-vercel-'));
process.env.TURSO_DATABASE_URL = 'file:' + path.join(dir, 'game.db');
process.env.LOCAL_DEVELOPMENT = 'true'; // skip the 3-second preview wait in tests
const { GET, POST } = await import('../api/index.mjs');
test.after(() => rmSync(dir, { recursive: true, force: true }));

let cookie = '';
async function call(p, data) {
  const req = new Request('https://example.vercel.app' + p, data === undefined
    ? { headers: { Cookie: cookie } }
    : { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json', Cookie: cookie, Origin: 'https://example.vercel.app', 'X-Forwarded-For': '203.0.113.9' } });
  const r = await (data === undefined ? GET : POST)(req);
  if (r.headers.get('Set-Cookie')) cookie = r.headers.get('Set-Cookie').split(';')[0];
  return { status: r.status, headers: r.headers, body: r.headers.get('Content-Type')?.includes('json') ? await r.json() : await r.text() };
}

test('Vercel entry point runs a full seven-round dive on libSQL with migrations applied', async () => {
  const health = await call('/api/health');
  assert.equal(health.body.database, true);
  let { body: game } = await call('/api/start', {});
  assert.match(cookie, /ok_player=/);
  for (let i = 0; i < 7; i++) {
    const answer = dailySet(etDate()).prompts[i].answers.find(a => a.tier === 'krillion').answer;
    const r = await call('/api/answer', { runId: game.runId, round: i, answer, confirm: true });
    assert.equal(r.status, 200); assert.equal(r.body.result.score, TIERS.krillion.score);
    const dup = await call('/api/answer', { runId: game.runId, round: i, answer });
    assert.equal(dup.body.alreadyScored, true);
    game = r.body.state;
    if (i < 6) assert.equal((await call('/api/next', { runId: game.runId })).body.round, i + 1);
  }
  assert.equal(game.score, 700); assert.equal(game.completed, true);
  const review = await call('/api/review?run=' + game.runId);
  assert.equal(review.status, 200); assert.equal(review.body.prompts.length, 7);
  const pause = await call('/api/start', { practice: true });
  assert.equal(pause.body.mode, 'practice');
  assert.equal((await call('/api/pause', { runId: pause.body.runId, paused: true })).status, 200);
});

test('Vercel entry point renders pages and security headers', async () => {
  const home = await call('/');
  assert.equal(home.status, 200); assert.match(home.body, /OpenKrillion/);
  assert.equal(home.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal((await call('/llms.txt')).status, 200);
  assert.equal((await call('/no-such-file.css')).status, 404);
});
