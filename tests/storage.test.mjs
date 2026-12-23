// Checks that saved lists come back, so your own compliments and favorites are not lost.
// Run it in the terminal with: npm test

import assert from 'node:assert/strict';
import { mock, test } from 'node:test';

// A pretend phone memory. It works like the real one, but forgets everything when the
// test ends, so the test can never touch the real compliments saved in your app.
const pretendMemory = new Map();
const pretendPhone = {
  getItem: async (key) => pretendMemory.get(key) ?? null,
  setItem: async (key, text) => {
    pretendMemory.set(key, text);
  },
};

// When storage.ts asks for the phone's memory, hand it the pretend one.
// This has to happen before storage.ts is loaded, so its import comes after.
mock.module('@react-native-async-storage/async-storage', {
  exports: { default: pretendPhone },
});
const { loadList, saveList } = await import('../src/storage.ts');

test('a saved list is still there when we load it again', async () => {
  // 1. Prepare: a small list, with a few characters that could cause trouble
  const list = ['You are "enough".', 'Slowly still counts ♥'];

  // 2. Do: save it, then load it again, like closing and opening the app
  await saveList('favorites', list);
  const loaded = await loadList('favorites');

  // 3. Check: we got back exactly what we saved
  assert.deepEqual(loaded, ['You are "enough".', 'Slowly still counts ♥']);
});
