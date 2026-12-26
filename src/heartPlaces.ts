// Works out where the hearts hang on the string of the favorites screen. HeartString.tsx draws them there.
// The garden's hill is a part of a big circle too, so Garden.tsx uses circleDrop for its flowers.

/** The string is the lowest part of a very big circle. This is the way from the circle's middle to its edge. */
export const STRING_RADIUS = 420;

// how far the first and the last heart are from the ends of the string
const EDGE = 40;

/**
 * Walk along a big circle, away from its highest or lowest point. This gives how much the height has changed.
 * sideways is how far you have gone to the left or right.
 */
export function circleDrop(radius: number, sideways: number) {
  // Think of a triangle with a right angle: from the circle's middle straight down, then sideways to where you are.
  // Its longest side is always the radius. We know how far sideways it is, and Pythagoras gives how far down.
  const down = Math.sqrt(radius ** 2 - sideways ** 2);
  return radius - down;
}

/**
 * Gives a place for each heart, spread evenly. A single heart hangs in the middle.
 * x is counted from the left. up is how much higher the string is there than at its lowest point.
 */
export function heartPlaces(count: number, width: number) {
  const middle = width / 2;
  const places: { x: number; up: number }[] = [];

  for (let position = 0; position < count; position++) {
    // 0 is the first heart, 1 is the last one, and the others are in between
    const part = count === 1 ? 0.5 : position / (count - 1);
    const x = EDGE + part * (width - 2 * EDGE);
    places.push({ x, up: circleDrop(STRING_RADIUS, x - middle) });
  }

  return places;
}
