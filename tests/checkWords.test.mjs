// Checks how the app decides whether the words you teach it are new.
// Run it in the terminal with: npm test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkWords } from '../src/checkWords.ts';

test('Lori knows words again, also with other capital letters and extra spaces', () => {
  const words = checkWords('  you are KIND ', ['Have a cookie.', 'You are kind']);

  // we get the spelling that is already saved, not the one that was just typed
  assert.deepEqual(words, { text: 'You are kind', isKnown: true });
});

test('new words are new, and lose only the spaces around them', () => {
  const words = checkWords('  You are brave ', ['You are kind']);

  assert.deepEqual(words, { text: 'You are brave', isKnown: false });
});

test('only spaces are no words', () => {
  assert.equal(checkWords('   ', ['You are kind']), null);
});
