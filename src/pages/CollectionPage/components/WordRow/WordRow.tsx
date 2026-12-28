import { IconButton, Text } from "@chakra-ui/react";
import { useState } from "react";
import type { ValueOf } from "type-fest";
import { deleteWord } from "@/api/dictionaryApi";
import type { Word } from "@/api/types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import { useDictionaryMutation } from "@/hooks/useDictionaryMutation";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { renderPartOfSpeech, renderWordStatus } from "@/utils/renders";
import { EditWordDialog } from "../EditWordDialog/EditWordDialog";
import { ROW_MODES } from "./constants";
import { getReviewDate, getReviewMessage } from "./helpers";
import { renderPencilIcon, renderTrashIcon } from "./renders";
import styles from "./WordRow.module.scss";

type WordRowProps = {
  word: Word;
};

export const WordRow = ({ word }: WordRowProps) => {
  const { id, term, translation, partsOfSpeech, status } = word;
  const [mode, setMode] = useState<ValueOf<typeof ROW_MODES>>(ROW_MODES.VIEW);
  const isDesktop = useIsDesktop();
  const deletion = useDictionaryMutation({ mutationFn: deleteWord });

  const onClose = () => {
    setMode(ROW_MODES.VIEW);
    deletion.reset();
  };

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
          onClick={() => setMode(ROW_MODES.EDIT)}
        >
          {renderPencilIcon()}
        </IconButton>
        <IconButton
          type="button"
          variant="ghost"
          color="var(--color-coral)"
          aria-label={`Видалити слово ${term}`}
          onClick={() => setMode(ROW_MODES.DELETE)}
        >
          {renderTrashIcon()}
        </IconButton>
      </div>
      <EditWordDialog word={word} isOpen={mode === ROW_MODES.EDIT} onClose={onClose} />
      <ConfirmDialog
        isOpen={mode === ROW_MODES.DELETE}
        title={`Видалити слово «${term}»?`}
        message="Слово і прогрес за ним зникнуть. Повернути їх не можна."
        confirmTitle="Видалити слово"
        isPending={deletion.isPending}
        isError={deletion.isError}
        onConfirm={() => deletion.mutate(id)}
        onClose={onClose}
      />
    </li>
  );
};
