import { formatCount, WORD_FORMS } from "@/utils/formatCount";

export const getDeleteMessage = (wordsCount: number) =>
  wordsCount === 0
    ? "У наборі немає слів, тож прогрес не зміниться."
    : `Разом із набором зникне ${formatCount(wordsCount, WORD_FORMS)} і весь прогрес за ними. Повернути їх не можна.`;
