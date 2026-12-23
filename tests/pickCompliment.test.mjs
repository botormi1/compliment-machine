// Checks how the app chooses the next compliment.
// Run it in the terminal with: npm test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pickCompliment } from '../src/pickCompliment.ts';

test('never picks the same compliment twice in a row', () => {
  // 1. Prepare: a short list, so a repeat would happen quickly if it were possible
  const compliments = ['one', 'two', 'three'];
  let current = 'one';

  // The pick is random, so one good pick could be luck. A thousand in a row can't be.
  for (let round = 0; round < 1000; round++) {
    // 2. Do: pick the next one
    const next = pickCompliment(compliments, current);

    // 3. Check: it is a different one, and it really comes from our list
    assert.notEqual(next, current);
    assert.ok(compliments.includes(next));

    current = next; // now this one is showing, ready for the next round
  }
});
