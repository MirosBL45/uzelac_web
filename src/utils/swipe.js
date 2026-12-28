export const MIN_SWIPE = 8; // px, less than this can still become a scroll
export const FLICK_SPEED = 0.5; // px per ms
export const RELEASE_TIME = 100; // ms before the release that count for its speed

// Movement of a finger since it touched the screen: sideways turns the 3D scene, up or down
// scrolls the page
export function isSidewaysSwipe(deltaX, deltaY) {
  return Math.abs(deltaX) >= MIN_SWIPE && Math.abs(deltaX) > Math.abs(deltaY);
}

// Speed of the finger at the moment of release, in px per ms. `moves` are the positions
// { x, y, time } from the oldest to the latest. A finger that stopped first has no speed.
export function getReleaseVelocity(moves, releaseTime) {
  const recent = moves.filter(({ time }) => releaseTime - time <= RELEASE_TIME);
  if (recent.length < 2) return { x: 0, y: 0 };

  const first = recent[0];
  const last = recent.at(-1);
  const duration = releaseTime - first.time;
  if (duration <= 0) return { x: 0, y: 0 };

  return { x: (last.x - first.x) / duration, y: (last.y - first.y) / duration };
}

export function isFlick({ x, y }) {
  return Math.hypot(x, y) >= FLICK_SPEED;
}
