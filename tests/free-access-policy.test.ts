import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const schema = readFileSync(new URL('../supabase/schema.sql', import.meta.url), 'utf8');

test('published lessons, including private-hosted lessons, have public read access', () => {
  assert.match(
    schema,
    /create policy "Read published lessons" on public\.lessons for select using \(published = true or \(select public\.is_admin\(\)\)\);/i,
  );
  assert.doesNotMatch(
    schema,
    /create policy "Read published lessons"[^;]*auth\.uid\(\)[^;]*;/i,
  );
});
