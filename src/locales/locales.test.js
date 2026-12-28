import { describe, it, expect } from "vitest";

import en from "./en.json";
import sr from "./sr.json";
import ru from "./ru.json";

const locales = { en, sr, ru };

// every key path; arrays contribute one path per element, so their lengths are compared too
function keyPaths(value, prefix = "") {
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      keyPaths(child, prefix ? `${prefix}.${key}` : key)
    );
  }
  return [prefix];
}

function leafValues(value) {
  if (value !== null && typeof value === "object") return Object.values(value).flatMap(leafValues);
  return [value];
}

describe("locales", () => {
  const reference = keyPaths(en).sort();

  it.each(Object.keys(locales))("%s has the same keys as en", (lang) => {
    expect(keyPaths(locales[lang]).sort()).toEqual(reference);
  });

  it.each(Object.keys(locales))("%s has only non-empty strings", (lang) => {
    for (const value of leafValues(locales[lang])) {
      expect(typeof value).toBe("string");
      expect(value.trim()).not.toBe("");
    }
  });
});
