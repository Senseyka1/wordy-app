import cx from "classnames";
import { useCallback, useEffect, useState } from "react";
import type { Word } from "@/api/types";
import {
  buildAnswer,
  buildPlacedWords,
  buildTermWords,
  buildTiles,
  findFreeTile,
  isDialogTarget,
  type LetterTile,
  removeLastTile,
} from "./helpers";
import { renderResetIcon } from "./renders";
import styles from "./LettersExercise.module.scss";

type LettersExerciseProps = {
  term: Word["term"];
  isLocked: boolean;
  isMistake: boolean;
  isCorrect: boolean;
  onAnswer: (answer: string) => void;
};

export const LettersExercise = ({
  term,
  isLocked,
  isMistake,
  isCorrect,
  onAnswer,
}: LettersExerciseProps) => {
  const [tiles] = useState(() => buildTiles(term));
  const [placedTiles, setPlacedTiles] = useState<LetterTile[]>([]);

  const isEmpty = placedTiles.length === 0;

  const onPlace = useCallback(
    (tile: LetterTile) => {
      const nextTiles = [...placedTiles, tile];
      setPlacedTiles(nextTiles);

      if (nextTiles.length === tiles.length) onAnswer(buildAnswer(term, nextTiles));
    },
    [onAnswer, placedTiles, term, tiles],
  );

  useEffect(() => {
    if (isLocked) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || isDialogTarget(event.target)) return;

      if (event.key === "Backspace") {
        setPlacedTiles(removeLastTile);
        return;
      }

      const tile = findFreeTile(tiles, placedTiles, event.key);

      if (tile) onPlace(tile);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLocked, onPlace, placedTiles, tiles]);

  const onRemove = (removedTile: LetterTile) =>
    setPlacedTiles(placedTiles.filter((tile) => tile !== removedTile));

  return (
    <div className={styles.exercise}>
      <div className={styles.answerBox}>
        {isEmpty && <p className={styles.hint}>Натискай на літери нижче</p>}
        <div className={styles.answerSizer} aria-hidden="true">
          {buildTermWords(term).map((slots, wordIndex) => (
            <span key={wordIndex} className={styles.answerWord}>
              {slots.map((_, slotIndex) => (
                <span key={slotIndex} className={styles.slot} />
              ))}
            </span>
          ))}
        </div>
        <div className={styles.answer} role="group" aria-label="Твоє слово">
          {buildPlacedWords(term, placedTiles.length).map((slots, wordIndex) => (
            <span key={wordIndex} className={styles.answerWord}>
              {slots.map(({ character, isFixed, letterIndex }, slotIndex) => {
                if (isFixed) {
                  return (
                    <span key={slotIndex} className={styles.fixedCharacter}>
                      {character}
                    </span>
                  );
                }

                const tile = placedTiles[letterIndex];

                return (
                  <button
                    key={slotIndex}
                    type="button"
                    lang="en"
                    disabled={isLocked}
                    aria-label={`Прибрати літеру ${tile.letter}`}
                    className={cx(
                      styles.placedLetter,
                      isCorrect ? styles.placedLetterCorrect : styles.placedLetterGeneral,
                    )}
                    onClick={() => onRemove(tile)}
                  >
                    {tile.letter}
                  </button>
                );
              })}
            </span>
          ))}
        </div>
        {!isEmpty && !isLocked && (
          <button
            type="button"
            className={styles.reset}
            aria-label="Прибрати всі літери"
            onClick={() => setPlacedTiles([])}
          >
            {renderResetIcon()}
          </button>
        )}
      </div>
      {!isMistake && (
        <div className={styles.bank} role="group" aria-label="Доступні літери">
          {tiles.map((tile) => (
            <button
              key={tile.id}
              type="button"
              lang="en"
              disabled={isLocked || placedTiles.includes(tile)}
              className={cx(
                styles.bankLetter,
                placedTiles.includes(tile) ? styles.bankLetterUsed : styles.bankLetterFree,
              )}
              onClick={() => onPlace(tile)}
            >
              {tile.letter}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
