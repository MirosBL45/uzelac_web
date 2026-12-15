import { describe, expect, it } from "vitest";

import { TILT_DEFAULTS, getResetTransform, getTiltTransform, getTiltTransition } from "./tilt";

const box = { left: 100, top: 200, width: 300, height: 400 };
const projectSettings = { ...TILT_DEFAULTS, max: 45, scale: 1, speed: 450 };

describe("TILT_DEFAULTS", () => {
  it("matches the react-tilt 1.0.2 defaults", () => {
    expect(TILT_DEFAULTS).toEqual({
      max: 35,
      perspective: 1000,
      easing: "cubic-bezier(.03,.98,.52,.99)",
      scale: 1.1,
      speed: 1000,
      reset: true,
    });
  });
});

describe("getTiltTransform", () => {
  it("does not tilt when the pointer is in the center", () => {
    const pointer = { clientX: 250, clientY: 400 };

    expect(getTiltTransform(pointer, box, TILT_DEFAULTS)).toBe(
      "perspective(1000px) rotateX(0.00deg) rotateY(0.00deg) scale3d(1.1, 1.1, 1.1)"
    );
  });

  it("tilts by ±max/2 in the top left corner", () => {
    const pointer = { clientX: 100, clientY: 200 };

    expect(getTiltTransform(pointer, box, TILT_DEFAULTS)).toBe(
      "perspective(1000px) rotateX(-17.50deg) rotateY(17.50deg) scale3d(1.1, 1.1, 1.1)"
    );
    expect(getTiltTransform(pointer, box, projectSettings)).toBe(
      "perspective(1000px) rotateX(-22.50deg) rotateY(22.50deg) scale3d(1, 1, 1)"
    );
  });

  it("tilts by ±max/2 in the bottom right corner", () => {
    const pointer = { clientX: 400, clientY: 600 };

    expect(getTiltTransform(pointer, box, TILT_DEFAULTS)).toBe(
      "perspective(1000px) rotateX(17.50deg) rotateY(-17.50deg) scale3d(1.1, 1.1, 1.1)"
    );
  });

  it("clamps a pointer outside the card to the nearest edge", () => {
    const topLeft = getTiltTransform({ clientX: 100, clientY: 200 }, box, TILT_DEFAULTS);
    const bottomRight = getTiltTransform({ clientX: 400, clientY: 600 }, box, TILT_DEFAULTS);

    expect(getTiltTransform({ clientX: 0, clientY: -50 }, box, TILT_DEFAULTS)).toBe(topLeft);
    expect(getTiltTransform({ clientX: 900, clientY: 1200 }, box, TILT_DEFAULTS)).toBe(bottomRight);
  });
});

describe("getResetTransform", () => {
  it("returns the flat transform with the given perspective", () => {
    expect(getResetTransform(1000)).toBe(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
  });
});

describe("getTiltTransition", () => {
  it("combines speed and easing", () => {
    expect(getTiltTransition(450, TILT_DEFAULTS.easing)).toBe(
      "450ms cubic-bezier(.03,.98,.52,.99)"
    );
  });
});
