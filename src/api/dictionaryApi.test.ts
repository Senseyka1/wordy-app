import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createCollection,
  deleteCollection,
  getCollection,
  getCollections,
  updateCollection,
} from "./collectionsApi";
import { API_ERRORS, EXERCISES, WORD_STATUSES } from "./constants";
import { createWord, deleteWord, getDailyPlan, submitAnswer, updateWord } from "./dictionaryApi";
import type { Word } from "./types";

const buildNewWord = (collectionId: string) => ({
  term: "smirk",
  translation: "ухмилка",
  partsOfSpeech: [],
  collectionId,
});

beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("createWord", () => {
  it("saves the word to an existing collection", async () => {
    const { id } = await createCollection({ title: "A" });
    const word = await createWord(buildNewWord(id));

    expect((await getCollection(id))?.words).toEqual([word]);
  });

  it("rejects a word for a deleted collection and saves nothing", async () => {
    const { id } = await createCollection({ title: "A" });
    await deleteCollection(id);

    await expect(createWord(buildNewWord(id))).rejects.toThrow(API_ERRORS.COLLECTION_NOT_FOUND);
    expect((await getDailyPlan()).words).toEqual([]);
  });

  it.each(["&", "..."])("rejects %s because it has no letters or digits", async (term) => {
    const { id } = await createCollection({ title: "A" });

    await expect(createWord({ ...buildNewWord(id), term })).rejects.toThrow(
      API_ERRORS.TERM_WITHOUT_LETTERS,
    );
    expect((await getCollection(id))?.words).toEqual([]);
  });
});

describe("updateWord", () => {
  it("saves the changed fields", async () => {
    const { id: collectionId } = await createCollection({ title: "A" });
    const word = await createWord(buildNewWord(collectionId));
    await updateWord({ ...buildNewWord(collectionId), id: word.id, term: "rock & roll" });

    expect((await getCollection(collectionId))?.words).toEqual([{ ...word, term: "rock & roll" }]);
  });

  it("rejects a deleted word", async () => {
    const { id: collectionId } = await createCollection({ title: "A" });
    const { id } = await createWord(buildNewWord(collectionId));
    await deleteWord(id);

    await expect(updateWord({ ...buildNewWord(collectionId), id })).rejects.toThrow(
      API_ERRORS.WORD_NOT_FOUND,
    );
  });

  it("rejects a term without letters and keeps the word", async () => {
    const { id: collectionId } = await createCollection({ title: "A" });
    const word = await createWord(buildNewWord(collectionId));

    await expect(
      updateWord({ ...buildNewWord(collectionId), id: word.id, term: "&" }),
    ).rejects.toThrow(API_ERRORS.TERM_WITHOUT_LETTERS);
    expect((await getCollection(collectionId))?.words).toEqual([word]);
  });
});

describe("submitAnswer", () => {
  const createTestWord = async () => {
    const { id } = await createCollection({ title: "A" });

    return createWord(buildNewWord(id));
  };

  const answerShownWord = ({ id, status, reviewStep }: Word, answer: string) =>
    submitAnswer({ wordId: id, shownProgress: { status, reviewStep }, answer });

  const getSavedWord = async ({ collectionId }: Word) =>
    (await getCollection(collectionId))?.words[0];

  it("saves the progress of the shown exercise", async () => {
    const word = await createTestWord();
    const result = await answerShownWord(word, word.translation);

    expect(result).toMatchObject({ isCorrect: true, isProgressSaved: true });
    expect(result.word.status).toBe(WORD_STATUSES.IN_PROGRESS);
    expect(await getSavedWord(word)).toEqual(result.word);
  });

  it.each([
    ["ухмилка", true],
    ["кіт", false],
  ])("checks %s by the shown exercise and keeps newer progress", async (answer, isCorrect) => {
    const word = await createTestWord();
    const { word: answeredWord } = await answerShownWord(word, word.translation);

    expect(await answerShownWord(word, answer)).toMatchObject({
      exercise: EXERCISES.CHOICE,
      isCorrect,
      isProgressSaved: false,
    });
    expect(await getSavedWord(word)).toEqual(answeredWord);
    expect((await getDailyPlan()).completedCount).toBe(1);
  });

  it("does not move the review date when typing was already completed in another tab", async () => {
    const word = await createTestWord();
    const { word: lettersWord } = await answerShownWord(word, word.translation);
    const { word: typingWord } = await answerShownWord(lettersWord, word.term);
    const { word: learnedWord } = await answerShownWord(typingWord, word.term);

    expect(learnedWord.status).toBe(WORD_STATUSES.LEARNED);
    expect(await answerShownWord(typingWord, word.term)).toMatchObject({
      isCorrect: true,
      isProgressSaved: false,
    });
    expect(await getSavedWord(word)).toEqual(learnedWord);
  });
});

describe("updateCollection", () => {
  it("rejects a deleted collection", async () => {
    const { id } = await createCollection({ title: "A" });
    await deleteCollection(id);

    await expect(updateCollection({ id, title: "B" })).rejects.toThrow(
      API_ERRORS.COLLECTION_NOT_FOUND,
    );
    expect(await getCollections()).toEqual([]);
  });
});
