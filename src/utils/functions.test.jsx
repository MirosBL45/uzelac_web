import { describe, expect, it } from "vitest";

import { firstSentence, splitContent } from "./functions";

// Builds a sentence of exactly `length` characters (without the ". " separator)
const sentenceOf = (letter, length) => letter.repeat(length);

describe("splitContent", () => {
  it("returns sentences without <br> when the text is short", () => {
    expect(splitContent("First sentence. Second sentence.")).toEqual([
      "First sentence. ",
      "Second sentence.",
    ]);
  });

  it("adds two <br> before the sentence that goes over 300 characters", () => {
    const first = sentenceOf("a", 150);
    const second = sentenceOf("b", 150);
    const third = sentenceOf("c", 20);

    const result = splitContent(`${first}. ${second}. ${third}`);

    expect(result).toHaveLength(5);
    expect(result[0]).toBe(`${first}. `);
    expect(result[1].type).toBe("br");
    expect(result[1].key).toBe("br1_1");
    expect(result[2].type).toBe("br");
    expect(result[2].key).toBe("br2_1");
    expect(result[3]).toBe(`${second}. `);
    expect(result[4]).toBe(third);
  });

  it("does not add <br> before the first sentence, even when it is longer than 300 characters", () => {
    const first = sentenceOf("a", 350);

    expect(splitContent(`${first}. Short.`)).toEqual([
      `${first}. `,
      expect.objectContaining({ type: "br", key: "br1_1" }),
      expect.objectContaining({ type: "br", key: "br2_1" }),
      "Short.",
    ]);
  });

  it('does not add ". " after the last sentence', () => {
    const result = splitContent("One. Two");

    expect(result).toEqual(["One. ", "Two"]);
    expect(result.at(-1)).toBe("Two");
  });
});

describe("firstSentence", () => {
  it('returns the text up to the first ". " with a period at the end', () => {
    expect(firstSentence("First sentence. Second sentence.")).toBe("First sentence.");
  });

  it('does not end the sentence at ". " right after a digit', () => {
    expect(
      firstSentence("Ovog 31. decembra održana je najveća žurka. Dok su gosti uplovili.")
    ).toBe("Ovog 31. decembra održana je najveća žurka.");
  });

  it("returns the whole text with a period when there is no sentence break", () => {
    expect(firstSentence("Only one sentence")).toBe("Only one sentence.");
  });
});
