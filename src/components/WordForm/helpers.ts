import type { Collection, NewWord, PartOfSpeech } from "@/api/types";
import { PARTS_OF_SPEECH_LIMIT } from "./constants";

export type WordFormValues = Omit<NewWord, "partsOfSpeech"> & {
  partsOfSpeech: (PartOfSpeech | null)[];
};

export const getAvailableCollectionId = (
  selectedId: Collection["id"],
  collections?: Collection[],
) => {
  if (!collections || collections.some(({ id }) => id === selectedId)) return selectedId;

  return collections[0]?.id ?? "";
};

export const getTrimmedWord = ({
  term,
  translation,
  partsOfSpeech,
  collectionId,
}: WordFormValues): NewWord => ({
  term: term.trim().replace(/\s+/g, " "),
  translation: translation.trim(),
  partsOfSpeech: partsOfSpeech.filter((partOfSpeech) => partOfSpeech !== null),
  collectionId,
});

const getTranslationsCount = (translation: NewWord["translation"]) =>
  translation.split(/[,;/]/).filter((variant) => variant.trim()).length;

export const getPartOfSpeechFields = ({ translation, partsOfSpeech }: WordFormValues) => {
  const fieldsCount = Math.min(
    Math.max(getTranslationsCount(translation), 1),
    PARTS_OF_SPEECH_LIMIT,
  );

  return Array.from({ length: fieldsCount }, (_, index) => partsOfSpeech[index] ?? null);
};

export const getPartOfSpeechLabel = (index: number) =>
  index === 0 ? "Частина мови" : `Частина мови ${index + 1}`;

const replaceText = (input: HTMLInputElement, text: string, start: number, end: number) => {
  input.focus();
  input.setRangeText(text, start, end, "end");
  // Lets React handle the change the same way as regular typing
  input.dispatchEvent(new Event("input", { bubbles: true }));
};

const getSelection = ({ selectionStart, selectionEnd, value }: HTMLInputElement) => ({
  start: selectionStart ?? value.length,
  end: selectionEnd ?? value.length,
});

export const insertCharacter = (input: HTMLInputElement, character: string) => {
  const { start, end } = getSelection(input);
  const nextLength = input.value.length - (end - start) + character.length;

  if (nextLength <= input.maxLength) replaceText(input, character, start, end);
};

export const removeCharacter = (input: HTMLInputElement) => {
  const { start, end } = getSelection(input);
  const removalStart = start === end ? Math.max(start - 1, 0) : start;

  replaceText(input, "", removalStart, end);
};
