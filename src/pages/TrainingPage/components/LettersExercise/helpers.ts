import type { Word } from "@/api/types";
import { shuffle } from "@/utils/shuffle";

export type LetterTile = {
  id: number;
  letter: string;
};

const isLetter = (character: string) => /[\p{L}\p{N}]/u.test(character);

export const buildTiles = (term: Word["term"]): LetterTile[] => {
  const letters = [...term].filter(isLetter);
  const tiles = shuffle(letters.map((letter, id) => ({ id, letter })));
  const isSameOrder = tiles.every(({ letter }, index) => letter === letters[index]);

  return isSameOrder ? [...tiles.slice(1), ...tiles.slice(0, 1)] : tiles;
};

export const buildTermWords = (term: Word["term"]) => {
  const slots = [...term].map((character, index, characters) => ({
    character,
    isFixed: !isLetter(character),
    letterIndex: characters.slice(0, index).filter(isLetter).length,
  }));

  return slots.reduce<(typeof slots)[]>(
    (termWords, slot) =>
      slot.character === " "
        ? [...termWords, []]
        : [...termWords.slice(0, -1), [...termWords[termWords.length - 1], slot]],
    [[]],
  );
};

const getIsWordStarted = (
  slots: ReturnType<typeof buildTermWords>[number],
  placedCount: number,
) => {
  const isSymbolWord = slots.every(({ isFixed }) => isFixed);

  return isSymbolWord
    ? placedCount > 0 && slots.every(({ letterIndex }) => letterIndex <= placedCount)
    : slots.some(({ isFixed, letterIndex }) => !isFixed && letterIndex < placedCount);
};

export const buildPlacedWords = (term: Word["term"], placedCount: number) =>
  buildTermWords(term)
    .filter((slots) => getIsWordStarted(slots, placedCount))
    .map((slots) =>
      slots.filter(({ isFixed, letterIndex }) =>
        isFixed ? letterIndex <= placedCount : letterIndex < placedCount,
      ),
    );

export const buildAnswer = (term: Word["term"], placedTiles: LetterTile[]) =>
  buildPlacedWords(term, placedTiles.length)
    .map((slots) =>
      slots
        .map(({ character, isFixed, letterIndex }) =>
          isFixed ? character : placedTiles[letterIndex].letter,
        )
        .join(""),
    )
    .join(" ");

export const findFreeTile = (tiles: LetterTile[], placedTiles: LetterTile[], key: string) =>
  tiles.find(
    (tile) => tile.letter.toLowerCase() === key.toLowerCase() && !placedTiles.includes(tile),
  );

export const removeLastTile = (placedTiles: LetterTile[]) => placedTiles.slice(0, -1);

export const isDialogTarget = (target: EventTarget | null) =>
  target instanceof Element && Boolean(target.closest("[role='alertdialog']"));
