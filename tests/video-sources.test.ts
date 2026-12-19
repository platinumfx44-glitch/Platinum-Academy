import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidYoutubeVideoId, extractYoutubeVideoId } from '../src/lib/content.ts';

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
