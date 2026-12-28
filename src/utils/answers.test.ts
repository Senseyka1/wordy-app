import { describe, expect, it } from "vitest";
import { compareAnswer } from "./answers";

const markDifferences = (answer: string, term: string) => {
  const { answerDifferences, termDifferences } = compareAnswer(answer, term);

  return [answerDifferences, termDifferences].map((differences) =>
    differences.map(({ text, isMatched }) => (isMatched ? text : `[${text}]`)).join(""),
  );
};

describe("compareAnswer", () => {
  it.each([
    ["A bum", "a bump", "A bum", "a bum[p]"],
    ["a bunp", "a bump", "a bu[n]p", "a bu[m]p"],
    ["a bummp", "a bump", "a bum[m]p", "a bump"],
    ["hapy", "happy", "hapy", "hap[p]y"],
    ["abump", "a bump", "abump", "a[ ]bump"],
    ["a  bump", "a bump", "a [ ]bump", "a bump"],
    ["  bump ", "a bump", "bump", "[a ]bump"],
    ["zz", "spot", "[zz]", "[spot]"],
    ["don’t", "don't", "don’t", "don't"],
  ])("compares «%s» with «%s»", (answer, term, markedAnswer, markedTerm) => {
    expect(markDifferences(answer, term)).toEqual([markedAnswer, markedTerm]);
  });
});
