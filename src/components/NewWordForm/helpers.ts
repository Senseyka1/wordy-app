import type { NewWord, Word } from "@/api/types";

export const getInitialValues = (collectionId: NewWord["collectionId"] = "") => ({
  term: "",
  translation: "",
  partsOfSpeech: [],
  collectionId,
});

export const getSuccessMessage = ({ term, translation }: Word) =>
  `Додано: ${term} (${translation}). Слово вже можна вчити в наборі.`;
