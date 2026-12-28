// Spin of a ball after a fast swipe: it turns on in the same direction, slows down and stops in
// its starting position, with the icon in front. Angles belong to the camera around the ball.

export const SPIN_TIME = 1.5; // seconds

const FULL_TURN = 2 * Math.PI;
const FRONT_POLAR = Math.PI / 2;

// `direction` is 1 or -1. The spin takes at least half a turn and less than one and a half.
export function createSpin(azimuth, polar, direction) {
  const turns = Math.ceil((direction * azimuth + Math.PI) / FULL_TURN);

  return { azimuth, polar, endAzimuth: direction * turns * FULL_TURN };
}

export function getSpinAngles({ azimuth, polar, endAzimuth }, seconds) {
  const progress = Math.min(seconds / SPIN_TIME, 1);
  const eased = 1 - (1 - progress) ** 3;

  return {
    azimuth: azimuth + (endAzimuth - azimuth) * eased,
    polar: polar + (FRONT_POLAR - polar) * eased,
    isDone: progress === 1,
  };
}
