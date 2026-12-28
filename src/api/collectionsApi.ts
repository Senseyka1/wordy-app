import { TRAINING_MODES, WORD_STATUSES } from "./constants";
import { readDatabase, writeDatabase } from "./database";
import { checkCollectionExists, checkTitleIsUnique, runInPromise } from "./helpers";
import { getTrainingWords } from "./scheduler";
import type {
  Collection,
  CollectionDetails,
  CollectionSummary,
  NewCollection,
  Word,
  WordStatus,
} from "./types";
import { getDateKey } from "@/utils/dates";

const getTrainingCount = (words: Word[]) =>
  getTrainingWords(words, TRAINING_MODES.REVIEW, getDateKey(new Date())).length;

export const getCollections = (): Promise<CollectionSummary[]> =>
  runInPromise(() => {
    const { words, collections } = readDatabase();

    return collections.map((collection) => {
      const collectionWords = words.filter(({ collectionId }) => collectionId === collection.id);
      const countByStatus = (wordStatus: WordStatus) =>
        collectionWords.filter(({ status }) => status === wordStatus).length;

      return {
        ...collection,
        wordsCount: collectionWords.length,
        newCount: countByStatus(WORD_STATUSES.NEW),
        trainingCount: getTrainingCount(collectionWords),
        inProgressCount: countByStatus(WORD_STATUSES.IN_PROGRESS),
        learnedCount: countByStatus(WORD_STATUSES.LEARNED),
      };
    });
  });

export const getCollection = (collectionId: Collection["id"]): Promise<CollectionDetails | null> =>
  runInPromise(() => {
    const { words, collections } = readDatabase();
    const collection = collections.find(({ id }) => id === collectionId);

    if (!collection) return null;

    const collectionWords = words.filter((word) => word.collectionId === collectionId);

    return {
      ...collection,
      trainingCount: getTrainingCount(collectionWords),
      words: collectionWords,
    };
  });

export const createCollection = (newCollection: NewCollection): Promise<Collection> =>
  runInPromise(() => {
    const database = readDatabase();
    checkTitleIsUnique(database.collections, newCollection.title);

    const collection = { id: crypto.randomUUID(), ...newCollection };
    writeDatabase({ ...database, collections: [...database.collections, collection] });

    return collection;
  });

export const updateCollection = (updatedCollection: Collection): Promise<void> =>
  runInPromise(() => {
    const database = readDatabase();
    checkCollectionExists(database.collections, updatedCollection.id);
    checkTitleIsUnique(
      database.collections.filter(({ id }) => id !== updatedCollection.id),
      updatedCollection.title,
    );

    writeDatabase({
      ...database,
      collections: database.collections.map((collection) =>
        collection.id === updatedCollection.id ? updatedCollection : collection,
      ),
    });
  });

export const deleteCollection = (collectionId: Collection["id"]): Promise<void> =>
  runInPromise(() => {
    const database = readDatabase();

    writeDatabase({
      ...database,
      words: database.words.filter((word) => word.collectionId !== collectionId),
      collections: database.collections.filter(({ id }) => id !== collectionId),
    });
  });
