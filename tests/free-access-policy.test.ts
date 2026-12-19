import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const schema = readFileSync(new URL('../supabase/schema.sql', import.meta.url), 'utf8');
const libraryRoute = readFileSync(new URL('../src/app/api/library/route.ts', import.meta.url), 'utf8');

test('published lessons, including private-hosted lessons, have public read access', () => {
  assert.match(
    schema,
    /create policy "Read published lessons" on public\.lessons for select using \(published = true or \(select public\.is_admin\(\)\)\);/i,
  );
  assert.doesNotMatch(
    schema,
    /create policy "Read published lessons"[^;]*auth\.uid\(\)[^;]*;/i,
  );
  assert.match(schema, /grant select on public\.categories, public\.courses, public\.lessons[^;]*to anon, authenticated;/i);
  assert.match(libraryRoute, /\.from\(type\)\.select\(fields\)\.eq\('published',true\)/i);
  assert.doesNotMatch(libraryRoute, /auth\.getUser\(/);
});
