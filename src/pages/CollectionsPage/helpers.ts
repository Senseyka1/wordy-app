import type { CollectionSummary } from "@/api/types";
import { COLLECTION_FORMS, formatCount, WORD_FORMS } from "@/utils/formatCount";

export const getCollectionsSummary = (collections: CollectionSummary[]) => {
  if (collections.length === 0) return "Наборів ще немає. Створи перший і додай у нього слова.";

  const totalWords = collections.reduce((total, { wordsCount }) => total + wordsCount, 0);

  return `${formatCount(collections.length, COLLECTION_FORMS)}, ${formatCount(totalWords, WORD_FORMS)}`;
};
