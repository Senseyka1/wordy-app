import type { Database } from "./database";
import type { Word } from "./types";

const PREVIOUS_STORAGE_KEY = "marker.mock-database.v2";
const MS_IN_MINUTE = 60_000;
const UUID_LENGTH = 36;

// Demo words were stamped with an exact midnight, words added by hand keep their real time.
const getIsAddedByUser = ({ createdAt }: Word) =>
  new Date(createdAt).getTime() % MS_IN_MINUTE !== 0;

const countCompletedWords = (words: Word[]) =>
  words.reduce<Database["activity"]>(
    (activity, { lastCompletedAt }) =>
      lastCompletedAt
        ? { ...activity, [lastCompletedAt]: (activity[lastCompletedAt] ?? 0) + 1 }
        : activity,
    {},
  );

export const importPreviousData = (): Database => {
  const previousDatabase = localStorage.getItem(PREVIOUS_STORAGE_KEY);

  if (!previousDatabase) return { collections: [], words: [], activity: {} };

  const { collections, words }: Database = JSON.parse(previousDatabase);
  const userWords = words.filter(getIsAddedByUser).map((word) => ({
    ...word,
    partsOfSpeech: [],
    lastAnsweredAt: word.lastAnsweredAt ?? null,
  }));
  const usedCollectionIds = new Set(userWords.map(({ collectionId }) => collectionId));

  return {
    collections: collections.filter(
      ({ id }) => id.length === UUID_LENGTH || usedCollectionIds.has(id),
    ),
    words: userWords,
    activity: countCompletedWords(userWords),
  };
};
