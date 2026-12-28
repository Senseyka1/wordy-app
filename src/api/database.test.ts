import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PARTS_OF_SPEECH, WORD_STATUSES } from "./constants";
import { createNewWord } from "./createNewWord";
import { readDatabase } from "./database";

const STORAGE_KEY = "wordy.database";
const PREVIOUS_STORAGE_KEY = "marker.mock-database.v2";
const ADDED_AT = new Date("2026-12-01T10:20:30.456Z");
const DEMO_ADDED_AT = new Date("2026-12-01T00:00:00.000Z");
const USER_COLLECTION = { id: "0b9e4d0c-6c1f-4f0e-9a52-3a4f6f1f7a11", title: "Мій набір" };

const storage = new Map<string, string>();

const saveToStorage = (key: string, value: unknown) => storage.set(key, JSON.stringify(value));

const buildStoredWord = (collectionId: string, createdAt = ADDED_AT) => {
  const { partsOfSpeech, lastAnsweredAt, ...word } = createNewWord(
    { term: "smirk", translation: "ухмилка", partsOfSpeech: [], collectionId },
    createdAt,
  );

  return { word, currentFields: { partsOfSpeech, lastAnsweredAt } };
};

beforeEach(() => {
  storage.clear();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("saved words", () => {
  const { word, currentFields } = buildStoredWord(USER_COLLECTION.id);

  it.each([
    ["a single part of speech", { partOfSpeech: PARTS_OF_SPEECH.VERB }, [PARTS_OF_SPEECH.VERB]],
    ["no part of speech", {}, []],
    [
      "a list of parts of speech",
      { partsOfSpeech: [PARTS_OF_SPEECH.NOUN, PARTS_OF_SPEECH.VERB] },
      [PARTS_OF_SPEECH.NOUN, PARTS_OF_SPEECH.VERB],
    ],
  ])("reads a word with %s and keeps its other fields", (_, storedFields, partsOfSpeech) => {
    const { lastAnsweredAt } = currentFields;
    const activity = { "2026-12-01": 1 };
    saveToStorage(STORAGE_KEY, {
      collections: [USER_COLLECTION],
      words: [{ ...word, lastAnsweredAt, ...storedFields }],
      activity,
    });

    expect(readDatabase()).toEqual({
      collections: [USER_COLLECTION],
      words: [{ ...word, lastAnsweredAt, partsOfSpeech }],
      activity,
    });
  });
});

describe("data of the previous version", () => {
  it("starts with an empty dictionary when there is none", () => {
    expect(readDatabase()).toEqual({ collections: [], words: [], activity: {} });
  });

  it("keeps the words and collections of the user and drops the demo ones", () => {
    const usedDemoCollection = { id: "travel", title: "Подорожі" };
    const { word, currentFields } = buildStoredWord(USER_COLLECTION.id);
    const { word: wordInDemoCollection } = buildStoredWord(usedDemoCollection.id);
    const { word: demoWord } = buildStoredWord("food", DEMO_ADDED_AT);
    const learnedWord = {
      ...word,
      status: WORD_STATUSES.LEARNED,
      learnedAt: "2026-12-05",
      nextReviewAt: "2026-12-12",
      lastCompletedAt: "2026-12-05",
    };
    const answeredWord = {
      ...wordInDemoCollection,
      lastCompletedAt: "2026-12-05",
      lastAnsweredAt: "2026-12-05T08:00:00.000Z",
    };
    saveToStorage(PREVIOUS_STORAGE_KEY, {
      collections: [USER_COLLECTION, usedDemoCollection, { id: "food", title: "Їжа" }],
      words: [learnedWord, answeredWord, { ...demoWord, lastCompletedAt: "2026-12-05" }],
    });

    const database = readDatabase();

    expect(database).toEqual({
      collections: [USER_COLLECTION, usedDemoCollection],
      words: [
        { ...learnedWord, ...currentFields },
        { ...answeredWord, partsOfSpeech: [] },
      ],
      activity: { "2026-12-05": 2 },
    });
    expect(JSON.parse(storage.get(STORAGE_KEY) ?? "")).toEqual(database);
  });

  it("does not import again over saved data", () => {
    const { word } = buildStoredWord(USER_COLLECTION.id);
    saveToStorage(STORAGE_KEY, { collections: [], words: [], activity: {} });
    saveToStorage(PREVIOUS_STORAGE_KEY, { collections: [USER_COLLECTION], words: [word] });

    expect(readDatabase().words).toEqual([]);
  });
});
