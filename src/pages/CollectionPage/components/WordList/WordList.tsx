import { Box, Heading, Input, Text } from "@chakra-ui/react";
import cx from "classnames";
import { type ChangeEvent, useCallback, useDeferredValue, useState } from "react";
import type { ValueOf } from "type-fest";
import type { Word } from "@/api/types";
import { Select } from "@/components/Select/Select";
import { DeleteWordDialog } from "../DeleteWordDialog/DeleteWordDialog";
import { EditWordDialog } from "../EditWordDialog/EditWordDialog";
import { WordRow } from "../WordRow/WordRow";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { DIALOG_MODES, STATUS_OPTIONS } from "./constants";
import { getVisibleWords } from "./helpers";
import styles from "./WordList.module.scss";

type WordListProps = {
  words: Word[];
};

type WordDialog = {
  wordId: Word["id"];
  mode: ValueOf<typeof DIALOG_MODES>;
  isOpen: boolean;
};

export const WordList = ({ words }: WordListProps) => {
  const [filters, setFilters] = useState({ search: "", status: "" });
  const [dialog, setDialog] = useState<WordDialog | null>(null);
  const deferredFilters = useDeferredValue(filters);

  const visibleWords = getVisibleWords(words, deferredFilters);
  const dialogWord = words.find(({ id }) => id === dialog?.wordId);
  const hasWords = words.length > 0;
  const isDesktop = useIsDesktop();
  const isTable = isDesktop && visibleWords.length > 0;

  const onSearchChange = ({ target }: ChangeEvent<HTMLInputElement>) =>
    setFilters((currentFilters) => ({ ...currentFilters, search: target.value }));

  const onStatusSelect = (status: string) =>
    setFilters((currentFilters) => ({ ...currentFilters, status }));

  const onEditClick = useCallback(
    (wordId: Word["id"]) => setDialog({ wordId, mode: DIALOG_MODES.EDIT, isOpen: true }),
    [],
  );

  const onDeleteClick = useCallback(
    (wordId: Word["id"]) => setDialog({ wordId, mode: DIALOG_MODES.DELETE, isOpen: true }),
    [],
  );

  const onDialogClose = () =>
    setDialog((currentDialog) => currentDialog && { ...currentDialog, isOpen: false });

  return (
    <Box as="section" layerStyle="panel" aria-labelledby="words-title">
      <Heading as="h2" id="words-title">
        Слова набору
      </Heading>
      {hasWords && (
        <div className={styles.filters}>
          <Input
            type="search"
            name="search"
            aria-label="Пошук слова"
            placeholder="Знайти слово або переклад"
            value={filters.search}
            onChange={onSearchChange}
          />
          <Select
            label="Статус слова"
            isLabelHidden
            options={STATUS_OPTIONS}
            value={filters.status}
            onSelect={onStatusSelect}
          />
        </div>
      )}
      {isTable && (
        <div className={styles.columns}>
          <p>
            Слова <span className={styles.count}>{visibleWords.length}</span>
          </p>
          <p>Переклад</p>
          <p>Статус</p>
          <p>Повторення</p>
          <p className={styles.actionsTitle}>Дії</p>
        </div>
      )}
      <ul className={cx({ [styles.listGeneral]: !isTable })}>
        {visibleWords.map((word) => (
          <WordRow
            key={word.id}
            word={word}
            onEditClick={onEditClick}
            onDeleteClick={onDeleteClick}
          />
        ))}
      </ul>
      {hasWords && visibleWords.length === 0 && (
        <Text color="fg.muted" className={styles.empty}>
          Нічого не знайдено. Зміни пошук або статус.
        </Text>
      )}
      {!hasWords && (
        <Text color="fg.muted" className={styles.empty}>
          У наборі ще немає слів. Додай перше кнопкою «Додати слово».
        </Text>
      )}
      {dialog?.mode === DIALOG_MODES.EDIT && dialogWord && (
        <EditWordDialog
          key={dialogWord.id}
          word={dialogWord}
          isOpen={dialog.isOpen}
          onClose={onDialogClose}
        />
      )}
      {dialog?.mode === DIALOG_MODES.DELETE && dialogWord && (
        <DeleteWordDialog
          key={dialogWord.id}
          word={dialogWord}
          isOpen={dialog.isOpen}
          onClose={onDialogClose}
        />
      )}
    </Box>
  );
};
