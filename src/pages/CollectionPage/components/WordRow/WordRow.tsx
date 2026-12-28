import { IconButton, Text } from "@chakra-ui/react";
import { memo } from "react";
import type { Word } from "@/api/types";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { renderPartOfSpeech, renderWordStatus } from "@/utils/renders";
import { getReviewDate, getReviewMessage } from "./helpers";
import { renderPencilIcon, renderTrashIcon } from "./renders";
import styles from "./WordRow.module.scss";

type WordRowProps = {
  word: Word;
  onEditClick: (wordId: Word["id"]) => void;
  onDeleteClick: (wordId: Word["id"]) => void;
};

export const WordRow = memo(({ word, onEditClick, onDeleteClick }: WordRowProps) => {
  const { id, term, translation, partsOfSpeech, status } = word;
  const isDesktop = useIsDesktop();

  return (
    <li className={styles.row}>
      <div className={styles.text}>
        <p lang="en" className={styles.term}>
          {term}
          {partsOfSpeech.map(renderPartOfSpeech)}
        </p>
        <p>{translation}</p>
      </div>
      <div className={styles.progress}>
        <div>{renderWordStatus(status)}</div>
        <Text color="fg.muted">{isDesktop ? getReviewDate(word) : getReviewMessage(word)}</Text>
      </div>
      <div className={styles.actions}>
        <IconButton
          type="button"
          variant="ghost"
          color="fg.muted"
          aria-label={`Редагувати слово ${term}`}
          onClick={() => onEditClick(id)}
        >
          {renderPencilIcon()}
        </IconButton>
        <IconButton
          type="button"
          variant="ghost"
          color="var(--color-coral)"
          aria-label={`Видалити слово ${term}`}
          onClick={() => onDeleteClick(id)}
        >
          {renderTrashIcon()}
        </IconButton>
      </div>
    </li>
  );
});

WordRow.displayName = "WordRow";
