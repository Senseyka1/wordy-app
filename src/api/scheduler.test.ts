import { describe, expect, it } from "vitest";
import { EXERCISES, TRAINING_MODES, WORD_STATUSES } from "./constants";
import type { TrainingMode, Word } from "./types";
import { createNewWord } from "./createNewWord";
import {
  applyAnswer,
  buildDailyWords,
  checkAnswer,
  getChoiceOptions,
  getExercise,
  getNextTrainingWord,
  getTrainingWords,
} from "./scheduler";

const TODAY = "2026-12-24";

const buildWord = (overrides: Partial<Word> = {}): Word => ({
  ...createNewWord(
    {
      term: "look forward to",
      translation: "чекати з нетерпінням",
      partsOfSpeech: [],
      collectionId: "test",
    },
    new Date(2026, 0, 1),
  ),
  ...overrides,
});

const buildWords = (count: number, prefix: string, overrides: Partial<Word>) =>
  Array.from({ length: count }, (_, index) =>
    buildWord({ ...overrides, id: `${prefix}-${index}` }),
  );

describe("applyAnswer", () => {
  it("learns a word in three exercises on the same day, then reviews it by dates", () => {
    const { IN_PROGRESS, LEARNED } = WORD_STATUSES;
    const steps = [
      { date: TODAY, exercise: EXERCISES.CHOICE, status: IN_PROGRESS, next: null },
      { date: TODAY, exercise: EXERCISES.LETTERS, status: IN_PROGRESS, next: null },
      { date: TODAY, exercise: EXERCISES.TYPING, status: LEARNED, next: "2026-12-31" },
      { date: "2026-12-31", exercise: EXERCISES.TYPING, status: LEARNED, next: "2027-01-14" },
      { date: "2027-01-14", exercise: EXERCISES.TYPING, status: LEARNED, next: "2027-02-04" },
      { date: "2027-02-04", exercise: EXERCISES.TYPING, status: LEARNED, next: "2027-02-25" },
    ];

    const finalWord = steps.reduce((word, { date, exercise, status, next }) => {
      expect(getExercise(word)).toBe(exercise);
      const answeredWord = applyAnswer(word, true, date);
      expect(answeredWord).toMatchObject({ status, nextReviewAt: next, lastCompletedAt: date });

      return answeredWord;
    }, buildWord());

    expect(finalWord.learnedAt).toBe(TODAY);
  });

  it.each([
    [WORD_STATUSES.NEW, 0],
    [WORD_STATUSES.IN_PROGRESS, 1],
    [WORD_STATUSES.IN_PROGRESS, 2],
  ])("restarts a word with status %s and step %i after a mistake", (status, reviewStep) => {
    expect(applyAnswer(buildWord({ status, reviewStep }), false, TODAY)).toMatchObject({
      status: WORD_STATUSES.NEW,
      reviewStep: 0,
      nextReviewAt: null,
      lastCompletedAt: null,
    });
  });

  it("returns a learned word to letters after a mistake and restarts its intervals", () => {
    const word = buildWord({
      status: WORD_STATUSES.LEARNED,
      reviewStep: 2,
      nextReviewAt: TODAY,
      learnedAt: "2026-11-01",
    });
    const failedWord = applyAnswer(word, false, TODAY);

    expect(failedWord).toMatchObject({ status: WORD_STATUSES.IN_PROGRESS, learnedAt: null });
    expect(getExercise(failedWord)).toBe(EXERCISES.LETTERS);

    const typedWord = applyAnswer(failedWord, true, TODAY);

    expect(getExercise(typedWord)).toBe(EXERCISES.TYPING);
    expect(applyAnswer(typedWord, true, TODAY).nextReviewAt).toBe("2026-12-31");
  });

  it("ignores review dates saved by the previous version for words in progress", () => {
    const word = buildWord({
      status: WORD_STATUSES.IN_PROGRESS,
      reviewStep: 1,
      nextReviewAt: "2026-12-28",
    });

    expect(getTrainingWords([word], TRAINING_MODES.REVIEW, TODAY)).toEqual([word]);
    expect(applyAnswer(word, true, TODAY)).toMatchObject({ reviewStep: 2, nextReviewAt: null });
  });
});

describe("buildDailyWords", () => {
  it("limits learned words to 10 and the whole plan to 30, in order of priority", () => {
    const ids = buildDailyWords(
      [
        ...buildWords(40, "new", {}),
        ...buildWords(5, "progress", { status: WORD_STATUSES.IN_PROGRESS, nextReviewAt: TODAY }),
        ...buildWords(15, "learned", { status: WORD_STATUSES.LEARNED, nextReviewAt: TODAY }),
      ],
      0,
      TODAY,
    ).map(({ id }) => id);

    expect(ids).toHaveLength(30);
    expect(ids.map((id) => id.split("-")[0])).toEqual([
      ...Array(10).fill("learned"),
      ...Array(5).fill("progress"),
      ...Array(15).fill("new"),
    ]);
  });

  it("sorts each group by its own date and skips words that are not due", () => {
    const learned = { status: WORD_STATUSES.LEARNED, nextReviewAt: TODAY };
    const inProgress = { status: WORD_STATUSES.IN_PROGRESS };

    expect(
      buildDailyWords(
        [
          buildWord({ id: "newer", createdAt: "2026-12-02" }),
          buildWord({ id: "older", createdAt: "2026-12-01" }),
          buildWord({ id: "recent", ...inProgress, lastAnsweredAt: "2026-12-23" }),
          buildWord({ id: "forgotten", ...inProgress, lastAnsweredAt: "2026-12-20" }),
          buildWord({ id: "future", ...learned, nextReviewAt: "2026-12-25" }),
          buildWord({ id: "learned-later", ...learned, learnedAt: "2026-11-02" }),
          buildWord({ id: "learned-first", ...learned, learnedAt: "2026-11-01" }),
        ],
        0,
        TODAY,
      ).map(({ id }) => id),
    ).toEqual(["learned-first", "learned-later", "forgotten", "recent", "older", "newer"]);
  });
});

describe("answers", () => {
  it("ignores case and outer spaces but not spaces between words", () => {
    const word = buildWord({ status: WORD_STATUSES.LEARNED });

    expect(checkAnswer(word, "  Look forward to ")).toBe(true);
    expect(checkAnswer(word, "look  forward to")).toBe(false);
    expect(checkAnswer(word, "lookforward to")).toBe(false);
    expect(checkAnswer(word, "look forward")).toBe(false);
  });

  it("offers unique options with the right translation, fewer in a small dictionary", () => {
    const word = buildWord({ translation: "а" });
    const words = ["а", "б", "б", "в"].map((translation) => buildWord({ translation }));

    expect(getChoiceOptions(word, words).sort()).toEqual(["а", "б", "в"]);
    expect(getChoiceOptions(word, [word])).toEqual(["а"]);
  });

  it("does not offer translations that differ only in case", () => {
    const word = buildWord({ translation: "великий" });
    const words = ["великий", "Великий", "малий", "Малий"].map((translation) =>
      buildWord({ translation }),
    );
    const options = getChoiceOptions(word, words);

    expect(options).toHaveLength(2);
    expect(options).toContain("великий");
    expect(options).not.toContain("Великий");
  });
});

describe("completed words in the daily list", () => {
  it("shows completed words first and recommends only what is left to the goal", () => {
    const completed = buildWords(28, "done", {
      status: WORD_STATUSES.IN_PROGRESS,
      nextReviewAt: "2026-12-27",
      lastCompletedAt: TODAY,
    });
    const ids = buildDailyWords([...buildWords(9, "new", {}), ...completed], 28, TODAY).map(
      ({ id }) => id,
    );

    expect(ids).toHaveLength(30);
    expect(ids[0]).toBe("done-0");
    expect(ids.slice(-2)).toEqual(["new-0", "new-1"]);
  });

  it("does not spend the review limit on words learned today", () => {
    const learned = { status: WORD_STATUSES.LEARNED, lastCompletedAt: TODAY, learnedAt: TODAY };
    const reviews = { status: WORD_STATUSES.LEARNED, nextReviewAt: TODAY, learnedAt: "2026-12-17" };
    const words = [...buildWords(10, "done", learned), ...buildWords(4, "review", reviews)];

    expect(buildDailyWords(words, 10, TODAY)).toHaveLength(14);
  });
});

describe("getNextTrainingWord", () => {
  const inProgress = { status: WORD_STATUSES.IN_PROGRESS, reviewStep: 1 };
  const getTime = (minute: number) => new Date(2026, 11, 24, 12, minute).toISOString();

  it("gives untouched words first, then the ones answered longest ago", () => {
    const first = buildWord({ id: "first", ...inProgress, lastAnsweredAt: getTime(1) });
    const second = buildWord({ id: "second", ...inProgress, lastAnsweredAt: getTime(2) });
    const third = buildWord({ id: "third", ...inProgress, lastAnsweredAt: getTime(3) });

    expect(getNextTrainingWord([first, second, buildWord({ id: "new" })], TODAY)?.id).toBe("new");
    expect(getNextTrainingWord([third, second, first], TODAY)?.id).toBe("first");
  });

  it("moves a mistake to the end and does not repeat it immediately", () => {
    const mistake = buildWord({ id: "mistake", lastAnsweredAt: getTime(5) });

    expect(getNextTrainingWord([mistake, buildWord({ id: "new" })], TODAY)?.id).toBe("new");
  });

  it("works with a single word and an empty collection", () => {
    expect(
      getNextTrainingWord([buildWord({ id: "one", lastAnsweredAt: getTime(1) })], TODAY)?.id,
    ).toBe("one");
    expect(getNextTrainingWord([], TODAY)).toBeUndefined();
  });
});

describe("getTrainingWords", () => {
  it("gives new words to learning, and everything except resting learned words to training", () => {
    const learned = { status: WORD_STATUSES.LEARNED };
    const words = [
      buildWord({ id: "new" }),
      buildWord({ id: "progress", status: WORD_STATUSES.IN_PROGRESS }),
      buildWord({ id: "learned-due", ...learned, nextReviewAt: TODAY }),
      buildWord({ id: "learned-resting", ...learned, nextReviewAt: "2026-12-25" }),
    ];
    const getIds = (mode: TrainingMode) => getTrainingWords(words, mode, TODAY).map(({ id }) => id);

    expect(getIds(TRAINING_MODES.LEARN)).toEqual(["new"]);
    expect(getIds(TRAINING_MODES.REVIEW)).toEqual(["new", "progress", "learned-due"]);
  });
});
