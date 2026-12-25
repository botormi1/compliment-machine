// Checks where the hearts hang on the string of the favorites screen.
// Run it in the terminal with: npm test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { heartPlaces } from '../src/heartPlaces.ts';

// Spreading things evenly means dividing by "one less than how many there are".
// With a single heart that is dividing by 0, so this is where such code breaks most easily.
test('your very first favorite hangs in the middle of the string', () => {
  const places = heartPlaces(1, 400);

  // one heart, halfway along the 400, at the lowest point of the string
  assert.deepEqual(places, [{ x: 200, up: 0 }]);
});
