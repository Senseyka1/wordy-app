import { WORD_STATUSES } from "@/api/constants";
import type { AnswerResult } from "@/api/types";

const MISTAKE_MESSAGES = {
  [WORD_STATUSES.NEW]: "Слово скоро трапиться ще раз.",
  [WORD_STATUSES.IN_PROGRESS]:
    "Починаємо це слово спочатку. Воно знову нове і скоро трапиться ще раз.",
  [WORD_STATUSES.LEARNED]: "Слово повертається у статус «В процесі» і скоро трапиться ще раз.",
};

export const getMistakeMessage = ({ previousStatus }: AnswerResult) =>
  MISTAKE_MESSAGES[previousStatus];
