import { Box, Heading, Input, Text } from "@chakra-ui/react";
import cx from "classnames";
import { type ChangeEvent, useState } from "react";
import type { Word } from "@/api/types";
import { Select } from "@/components/Select/Select";
import { WordRow } from "../WordRow/WordRow";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { STATUS_OPTIONS } from "./constants";
import { getVisibleWords } from "./helpers";
import styles from "./WordList.module.scss";

type WordListProps = {
  words: Word[];
};

export const WordList = ({ words }: WordListProps) => {
  const [filters, setFilters] = useState({ search: "", status: "" });

  const visibleWords = getVisibleWords(words, filters);
  const hasWords = words.length > 0;
  const isDesktop = useIsDesktop();
  const isTable = isDesktop && visibleWords.length > 0;

  const onSearchChange = ({ target }: ChangeEvent<HTMLInputElement>) =>
    setFilters((currentFilters) => ({ ...currentFilters, search: target.value }));

  const onStatusSelect = (status: string) =>
    setFilters((currentFilters) => ({ ...currentFilters, status }));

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
          <WordRow key={word.id} word={word} />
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
    </Box>
  );
};
