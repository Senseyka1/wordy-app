import { WORD_STATUSES } from "./constants";
import type { NewWord, Word } from "./types";

export const createNewWord = (
  { term, translation, partsOfSpeech, collectionId }: NewWord,
  createdAt: Date,
): Word => ({
  id: crypto.randomUUID(),
  term,
  translation,
  partsOfSpeech,
  collectionId,
  createdAt: createdAt.toISOString(),
  status: WORD_STATUSES.NEW,
  reviewStep: 0,
  nextReviewAt: null,
  learnedAt: null,
  lastCompletedAt: null,
  lastAnsweredAt: null,
});
