import type { Word } from "@/api/types";

type WordFilters = {
  search: string;
  status: string;
};

export const getVisibleWords = (words: Word[], { search, status }: WordFilters) => {
  const query = search.trim().toLowerCase();

  return words
    .filter(
      (word) =>
        (!status || word.status === status) &&
        [word.term, word.translation].some((text) => text.toLowerCase().includes(query)),
    )
    .sort((first, second) => second.createdAt.localeCompare(first.createdAt));
};
