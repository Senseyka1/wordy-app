import { describe, expect, it } from "vitest";
import { buildAnswer, buildPlacedWords, buildTiles } from "./helpers";

const buildOrderedTiles = (term: string) => buildTiles(term).sort((a, b) => a.id - b.id);

const getPlacedText = (term: string, placedCount: number) =>
  buildPlacedWords(term, placedCount).map((slots) =>
    slots.map(({ character }) => character).join(""),
  );

describe("buildAnswer", () => {
  it.each(["rock & roll", "sth / sb", "& co", "to be -", "well-known", "look forward to"])(
    "rebuilds %s from letters placed in the right order",
    (term) => {
      expect(buildAnswer(term, buildOrderedTiles(term))).toBe(term);
    },
  );
});

describe("buildPlacedWords", () => {
  it("shows a separate symbol once all letters before it are placed", () => {
    expect(getPlacedText("rock & roll", 3)).toEqual(["roc"]);
    expect(getPlacedText("rock & roll", 4)).toEqual(["rock", "&"]);
    expect(getPlacedText("rock & roll", 5)).toEqual(["rock", "&", "r"]);
  });

  it("shows nothing before the first letter is placed", () => {
    expect(getPlacedText("& co", 0)).toEqual([]);
  });
});
