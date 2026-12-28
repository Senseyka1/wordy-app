import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createCollection, deleteCollection, getCollection } from "./collectionsApi";
import { API_ERRORS } from "./constants";
import { createWord, getDailyPlan } from "./dictionaryApi";

const buildNewWord = (collectionId: string) => ({
  term: "smirk",
  translation: "ухмилка",
  partsOfSpeech: [],
  collectionId,
});

describe("createWord", () => {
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
});
