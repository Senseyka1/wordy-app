import { Heading } from "@chakra-ui/react";
import { useState } from "react";
import cx from "classnames";
import type { DailyPlan, DailyPlanWord } from "@/api/types";
import { FREE_SLOT_FORMS, formatCount } from "@/utils/formatCount";
import { WORD_STATUS_TITLES } from "@/utils/wordStatuses";
import { HIGHLIGHT_STEP_MS } from "./constants";
import { getFreeSlotsCount } from "./helpers";
import styles from "./DailyWords.module.scss";

export const DailyWords = ({ goal, completedCount, words }: DailyPlan) => {
  const [selectedWordId, setSelectedWordId] = useState<DailyPlanWord["id"] | null>(null);

  const selectedWord = words.find(({ id }) => id === selectedWordId);
  const freeSlotsCount = getFreeSlotsCount({ goal, completedCount, words });

  return (
    <div className={styles.dailyWords}>
      <Heading as="h2">Слова дня</Heading>
      <ul className={styles.list}>
        {words.map(({ id, term, isCompleted }, index) => (
          <li key={id} className={styles.item}>
            <button
              type="button"
              lang="en"
              aria-pressed={id === selectedWordId}
              className={cx(styles.word, isCompleted ? styles.wordCompleted : styles.wordGeneral, {
                [styles.wordSelected]: id === selectedWordId,
              })}
              style={{ animationDelay: `${index * HIGHLIGHT_STEP_MS}ms` }}
              onClick={() => setSelectedWordId(id)}
            >
              {term}
            </button>
            {isCompleted && <span className={styles.visuallyHidden}>, пройдено</span>}
          </li>
        ))}
        {Array.from({ length: freeSlotsCount }, (_, index) => (
          <li key={index} className={styles.freeSlot} aria-hidden="true" />
        ))}
      </ul>
      <div
        className={cx(styles.details, { [styles.detailsPinned]: Boolean(selectedWord) })}
        aria-live="polite"
      >
        {selectedWord ? (
          <p>
            <span className={styles.translation}>{selectedWord.translation}</span>
            <span className={styles.hint}>
              {" "}
              <span lang="en">{selectedWord.term}</span>,{" "}
              {WORD_STATUS_TITLES[selectedWord.status].toLowerCase()}, набір «
              {selectedWord.collectionTitle}»
            </span>
          </p>
        ) : (
          <p className={styles.hint}>
            {words.length > 0 &&
              "Натисни на слово, щоб побачити переклад. Маркером позначено пройдені сьогодні. "}
            {freeSlotsCount > 0 &&
              `У плані ще ${formatCount(freeSlotsCount, FREE_SLOT_FORMS)}, додай нові слова.`}
          </p>
        )}
      </div>
    </div>
  );
};
