import { describe, expect, it } from "vitest";

import { FLICK_SPEED, MIN_SWIPE, getReleaseVelocity, isFlick, isSidewaysSwipe } from "./swipe";

describe("isSidewaysSwipe", () => {
  it("recognizes a swipe to the left and to the right", () => {
    expect(isSidewaysSwipe(30, 5)).toBe(true);
    expect(isSidewaysSwipe(-30, -5)).toBe(true);
  });

  it("leaves a swipe up or down to the page scroll", () => {
    expect(isSidewaysSwipe(5, 30)).toBe(false);
    expect(isSidewaysSwipe(-5, -30)).toBe(false);
  });

  it("does not decide before the finger moves far enough", () => {
    expect(isSidewaysSwipe(MIN_SWIPE - 1, 0)).toBe(false);
    expect(isSidewaysSwipe(MIN_SWIPE, 0)).toBe(true);
  });

  it("treats an exact diagonal as a scroll", () => {
    expect(isSidewaysSwipe(20, 20)).toBe(false);
    expect(isSidewaysSwipe(20, -20)).toBe(false);
  });
});

describe("getReleaseVelocity", () => {
  it("returns px per ms with the direction of the swipe", () => {
    const moves = [
      { x: 100, y: 50, time: 1000 },
      { x: 60, y: 60, time: 1040 },
      { x: 20, y: 70, time: 1080 },
    ];

    expect(getReleaseVelocity(moves, 1080)).toEqual({ x: -1, y: 0.25 });
  });

  it("ignores everything older than the last 100 ms", () => {
    const moves = [
      { x: 0, y: 0, time: 0 },
      { x: 500, y: 0, time: 900 },
      { x: 510, y: 0, time: 1000 },
    ];

    expect(getReleaseVelocity(moves, 1000).x).toBeCloseTo(0.1, 10);
  });

  it("returns zero when the finger stops before the release", () => {
    const moves = [
      { x: 0, y: 0, time: 0 },
      { x: 80, y: 0, time: 50 },
    ];

    expect(getReleaseVelocity(moves, 400)).toEqual({ x: 0, y: 0 });
  });

  it("returns zero without movement", () => {
    expect(getReleaseVelocity([], 0)).toEqual({ x: 0, y: 0 });
    expect(getReleaseVelocity([{ x: 5, y: 5, time: 10 }], 10)).toEqual({ x: 0, y: 0 });
  });
});

describe("isFlick", () => {
  it("separates a fast release from a slow one in every direction", () => {
    expect(isFlick({ x: FLICK_SPEED, y: 0 })).toBe(true);
    expect(isFlick({ x: -1.2, y: 0.3 })).toBe(true);
    expect(isFlick({ x: 0.2, y: -0.2 })).toBe(false);
    expect(isFlick({ x: 0, y: 0 })).toBe(false);
  });
});
