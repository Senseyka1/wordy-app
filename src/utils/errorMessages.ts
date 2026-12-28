import { API_ERRORS } from "@/api/constants";

export const getErrorMessage = ({ message }: Error) => {
  if (message === API_ERRORS.WORD_EXISTS) return "Це слово вже є у твоєму словнику.";
  if (message === API_ERRORS.WORD_NOT_FOUND) return "Цього слова вже немає. Онови сторінку.";
  if (message === API_ERRORS.TERM_WITHOUT_LETTERS)
    return "Додай до слова хоча б одну літеру або цифру.";
  if (message === API_ERRORS.COLLECTION_EXISTS) return "Набір із такою назвою вже є.";
  if (message === API_ERRORS.COLLECTION_NOT_FOUND)
    return "Цього набору вже немає. Онови сторінку й вибери інший.";

  return "Не вдалося зберегти зміни. Спробуй ще раз.";
};
