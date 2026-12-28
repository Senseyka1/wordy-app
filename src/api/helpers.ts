import { API_ERRORS } from "./constants";
import type { Collection, Word } from "./types";

export const runInPromise = <Result>(getResult: () => Result): Promise<Result> =>
  new Promise((resolve) => resolve(getResult()));

export const checkTermIsUnique = (words: Word[], newTerm: Word["term"]) => {
  if (words.some(({ term }) => term.toLowerCase() === newTerm.toLowerCase())) {
    throw new Error(API_ERRORS.WORD_EXISTS);
  }
};

export const checkTitleIsUnique = (collections: Collection[], newTitle: Collection["title"]) => {
  if (collections.some(({ title }) => title.toLowerCase() === newTitle.toLowerCase())) {
    throw new Error(API_ERRORS.COLLECTION_EXISTS);
  }
};

export const checkCollectionExists = (
  collections: Collection[],
  collectionId: Collection["id"],
) => {
  if (!collections.some(({ id }) => id === collectionId)) {
    throw new Error(API_ERRORS.COLLECTION_NOT_FOUND);
  }
};
