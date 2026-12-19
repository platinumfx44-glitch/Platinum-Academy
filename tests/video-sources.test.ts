import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isValidYoutubeVideoId, extractYoutubeVideoId, lessons } from '../src/lib/content.ts';

test('YouTube embeds accept only standard 11-character video IDs', () => {
  assert.equal(isValidYoutubeVideoId('dQw4w9WgXcQ'), true);
  assert.equal(isValidYoutubeVideoId('a_b-cD12345'), true);
  assert.equal(isValidYoutubeVideoId('https://youtube.com/watch?v=dQw4w9WgXcQ'), false);
  assert.equal(isValidYoutubeVideoId('short'), false);
  assert.equal(isValidYoutubeVideoId('eleven-chars!'), false);
  assert.equal(isValidYoutubeVideoId(null), false);
});

test('YouTube URLs are normalized from supported official URL forms only', () => {
  for (const url of [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=20',
    'https://youtu.be/dQw4w9WgXcQ?si=abc',
    'https://m.youtube.com/shorts/dQw4w9WgXcQ',
    'https://youtube-nocookie.com/embed/dQw4w9WgXcQ',
  ]) assert.equal(extractYoutubeVideoId(url), 'dQw4w9WgXcQ');
  assert.equal(extractYoutubeVideoId('http://youtube.com/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(extractYoutubeVideoId('https://youtube.com.example/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(extractYoutubeVideoId('https://www.youtube.com/watch?v=too-short'), null);
});

test('all eight supplied YouTube sources have the expected ID and neutral, bilingual library cards', () => {
  const ids = ['Q9xxS2uED2g','1G1liP9JQdU','H7N6jnJfkRM','hQcU-5-Nyrw','gnjiuWZ3xJE','aXMBPTVabi4','1Gfms_eUA_U','yFm8NnyFPh4'];
  const supplied = lessons.filter((lesson) => lesson.id.startsWith('youtube-lesson-'));
  assert.equal(supplied.length, 8);
  for (const [index, id] of ids.entries()) {
    const lesson = supplied[index];
    assert.ok(isValidYoutubeVideoId(id));
    assert.equal(extractYoutubeVideoId(`https://youtu.be/${id}`), id);
    assert.equal(lesson.video_id, id);
    assert.equal(lesson.title, `Trading Lesson ${String(index + 1).padStart(2, '0')}`);
    assert.ok(lesson.title_ar);
    assert.equal(lesson.category, 'general');
  }
  const seedSql = readFileSync(new URL('../supabase/seed-video-library.sql', import.meta.url), 'utf8');
  for (const id of ids) assert.ok(seedSql.includes(`'${id}'`), `database seed missing ${id}`);
  assert.match(seedSql, /published\s*\n?\s*\)\s*select/i);
});
