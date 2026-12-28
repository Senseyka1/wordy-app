import { TRAINING_MODES } from "@/api/constants";

export const EMPTY_MESSAGES = {
  [TRAINING_MODES.LEARN]:
    "Нових слів у наборі немає. Повторюй пройдені через «Тренувати» або додай нові.",
  [TRAINING_MODES.REVIEW]:
    "Усі слова набору вивчено! Вони повернуться сюди, коли настане дата повторення.",
};
