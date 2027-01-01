import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { COMPUTER_MODEL, PLANET_MODEL, getPercent } from "./models";

describe("models", () => {
  it.each([COMPUTER_MODEL, PLANET_MODEL])("has the real size of $url", ({ url, size }) => {
    expect(statSync(`public/${url}`).size).toBe(size);
  });
});

describe("getPercent", () => {
  it("grows from 0 to 100 with the downloaded bytes", () => {
    expect(getPercent(0, 200)).toBe(0);
    expect(getPercent(50, 200)).toBe(25);
    expect(getPercent(200, 200)).toBe(100);
  });

  it("never goes over 100", () => {
    expect(getPercent(300, 200)).toBe(100);
  });
});
