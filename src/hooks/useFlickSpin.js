import { useCallback, useRef } from "react";
import { Spherical } from "three";
import { useFrame, useThree } from "@react-three/fiber";

import { createSpin, getSpinAngles } from "../utils/flickSpin";

const MAX_FRAME_TIME = 0.05; // seconds, so a slow frame does not make the ball jump

// Turns `camera` around its ball after a fast swipe, until the ball is back in its starting
// position. Works only inside <Canvas>.
function useFlickSpin(camera) {
  const invalidate = useThree((state) => state.invalidate);
  const spin = useRef(null);

  const startSpin = useCallback(
    (velocity) => {
      const { radius, phi, theta } = new Spherical().setFromVector3(camera.position);
      // The camera goes the opposite way from the finger
      const direction = velocity.x > 0 ? -1 : 1;
      spin.current = { ...createSpin(theta, phi, direction), radius, time: 0 };
      invalidate();
    },
    [camera, invalidate]
  );

  const stopSpin = useCallback(() => {
    spin.current = null;
  }, []);

  // Before OrbitControls (-1), which then point the camera at the ball
  useFrame((_, delta) => {
    if (!spin.current) return;
    spin.current.time += Math.min(delta, MAX_FRAME_TIME);
    const { azimuth, polar, isDone } = getSpinAngles(spin.current, spin.current.time);
    camera.position.setFromSphericalCoords(spin.current.radius, polar, azimuth);
    if (isDone) spin.current = null;
    invalidate();
  }, -2);

  return { startSpin, stopSpin };
}

export default useFlickSpin;
