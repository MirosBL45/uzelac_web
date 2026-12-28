import { describe, expect, it } from "vitest";

import { SPIN_TIME, createSpin, getSpinAngles } from "./flickSpin";

const startAngles = [-3.1, -Math.PI / 2, -0.4, 0, 0.4, Math.PI / 2, Math.PI];

describe("createSpin", () => {
  it.each([1, -1])("ends with the icon in front in direction %i", (direction) => {
    for (const azimuth of startAngles) {
      const { endAzimuth } = createSpin(azimuth, 1, direction);

      expect(Math.cos(endAzimuth)).toBeCloseTo(1, 10);
    }
  });

  it.each([1, -1])("turns between 0.5 and 1.5 times in direction %i", (direction) => {
    for (const azimuth of startAngles) {
      const angle = (createSpin(azimuth, 1, direction).endAzimuth - azimuth) * direction;

      expect(angle).toBeGreaterThanOrEqual(Math.PI - 1e-9);
      expect(angle).toBeLessThan(3 * Math.PI);
    }
  });
});

describe("getSpinAngles", () => {
  const spin = createSpin(0.8, 1.1, 1);

  it("starts from the angle at which the ball was released", () => {
    expect(getSpinAngles(spin, 0)).toEqual({ azimuth: 0.8, polar: 1.1, isDone: false });
  });

  it("only slows down on the way", () => {
    const angles = [0, 0.3, 0.6, 0.9, 1.2, 1.5].map((time) => getSpinAngles(spin, time).azimuth);
    const steps = angles.slice(1).map((angle, i) => angle - angles[i]);

    expect(steps).toEqual([...steps].sort((a, b) => b - a));
    expect(Math.min(...steps)).toBeGreaterThan(0);
  });

  it("ends exactly in the starting position and stays there", () => {
    for (const time of [SPIN_TIME, SPIN_TIME + 5]) {
      const { azimuth, polar, isDone } = getSpinAngles(spin, time);

      expect(azimuth).toBeCloseTo(spin.endAzimuth, 10);
      expect(polar).toBeCloseTo(Math.PI / 2, 10);
      expect(isDone).toBe(true);
    }
  });
});
