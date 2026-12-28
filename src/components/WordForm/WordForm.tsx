import { Button, Field, Input, Text } from "@chakra-ui/react";
import { type ChangeEvent, type FormEvent, useId, useRef, useState } from "react";
import { PARTS_OF_SPEECH } from "@/api/constants";
import type { Collection, NewWord } from "@/api/types";
import { KEYBOARD_LAYOUTS } from "@/components/ScreenKeyboard/constants";
import { ScreenKeyboard } from "@/components/ScreenKeyboard/ScreenKeyboard";
import { Select } from "@/components/Select/Select";
import { useScreenKeyboardSetting } from "@/hooks/useScreenKeyboardSetting";
import { getErrorMessage } from "@/utils/errorMessages";
import { WORD_MAX_LENGTH } from "./constants";
import {
  getAvailableCollectionId,
  getPartOfSpeechFields,
  getPartOfSpeechLabel,
  getTrimmedWord,
  insertCharacter,
  removeCharacter,
  type WordFormValues,
} from "./helpers";
import { getPartOfSpeechOptions } from "./renders";
import styles from "./WordForm.module.scss";

type WordFormProps = {
  initialValues: NewWord;
  collections?: Collection[];
  submitTitle: string;
  isPending: boolean;
  isTermFocused: boolean;
  error: Error | null;
  onEdit: () => void;
  onSubmit: (word: NewWord) => void;
  onCancel?: () => void;
};

export const WordForm = ({
  initialValues,
  collections,
  submitTitle,
  isPending,
  isTermFocused,
  error,
  onEdit,
  onSubmit,
  onCancel,
}: WordFormProps) => {
  const [values, setValues] = useState<WordFormValues>(initialValues);
  const [isTranslationActive, setIsTranslationActive] = useState(false);
  const termRef = useRef<HTMLInputElement>(null);
  const translationRef = useRef<HTMLInputElement>(null);
  const errorId = useId();
  const { isKeyboardVisible } = useScreenKeyboardSetting();

  const activeInputRef = isTranslationActive ? translationRef : termRef;
  const inputMode = isKeyboardVisible ? "none" : "text";

  const collectionId = getAvailableCollectionId(values.collectionId, collections);
  const partOfSpeechFields = getPartOfSpeechFields(values);
  const word = getTrimmedWord({ ...values, partsOfSpeech: partOfSpeechFields, collectionId });
  const isSubmitDisabled = isPending || !word.term || !word.translation || !word.collectionId;

  const onFieldChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    setValues((currentValues) => ({ ...currentValues, [target.name]: target.value }));
    onEdit();
  };

  const onPartOfSpeechSelect = (fieldIndex: number, selectedValue: string) => {
    const partOfSpeech =
      Object.values(PARTS_OF_SPEECH).find((value) => value === selectedValue) ?? null;
    setValues((currentValues) => ({
      ...currentValues,
      partsOfSpeech: partOfSpeechFields.with(fieldIndex, partOfSpeech),
    }));
    onEdit();
  };

  const onCollectionSelect = (selectedId: Collection["id"]) => {
    setValues((currentValues) => ({ ...currentValues, collectionId: selectedId }));
    onEdit();
  };

  const onCharacterClick = (character: string) => {
    if (activeInputRef.current) insertCharacter(activeInputRef.current, character);
  };

  const onBackspaceClick = () => {
    if (activeInputRef.current) removeCharacter(activeInputRef.current);
  };

  const onFormSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!isSubmitDisabled) onSubmit(word);
  };

  return (
    <form className={styles.form} onSubmit={onFormSubmit}>
      <Field.Root required invalid={Boolean(error)}>
        <Field.Label>
          Англійською <Field.RequiredIndicator />
        </Field.Label>
        <Input
          ref={termRef}
          name="term"
          inputMode={inputMode}
          lang="en"
          fontSize="18px"
          value={values.term}
          maxLength={WORD_MAX_LENGTH}
          placeholder="serendipity"
          autoFocus={isTermFocused}
          autoComplete="off"
          autoCapitalize="none"
          aria-describedby={errorId}
          onFocus={() => setIsTranslationActive(false)}
          onChange={onFieldChange}
        />
      </Field.Root>
      <Field.Root required>
        <Field.Label>
          Переклад <Field.RequiredIndicator />
        </Field.Label>
        <Input
          ref={translationRef}
          name="translation"
          inputMode={inputMode}
          value={values.translation}
          maxLength={WORD_MAX_LENGTH}
          placeholder="щасливий випадок"
          autoComplete="off"
          onFocus={() => setIsTranslationActive(true)}
          onChange={onFieldChange}
        />
      </Field.Root>
      {partOfSpeechFields.map((partOfSpeech, index) => (
        <Select
          key={index}
          label={getPartOfSpeechLabel(index)}
          options={getPartOfSpeechOptions(partOfSpeechFields.toSpliced(index, 1))}
          value={partOfSpeech ?? ""}
          onSelect={(selectedValue) => onPartOfSpeechSelect(index, selectedValue)}
        />
      ))}
      {collections && (
        <Select
          label="Набір"
          options={collections.map(({ id, title }) => ({ value: id, label: title }))}
          value={collectionId}
          onSelect={onCollectionSelect}
        />
      )}
      <div className={styles.actions}>
        <Button type="submit" px="18px" className={styles.submit} disabled={isSubmitDisabled}>
          {submitTitle}
        </Button>
        {onCancel && (
          <Button type="button" px="18px" variant="subtle" colorPalette="gray" onClick={onCancel}>
            Скасувати
          </Button>
        )}
      </div>
      <Text id={errorId} role="alert" color="fg.error" className={styles.error}>
        {error && getErrorMessage(error)}
      </Text>
      {isKeyboardVisible && (
        <div className={styles.keyboard}>
          <ScreenKeyboard
            layout={isTranslationActive ? KEYBOARD_LAYOUTS.UKRAINIAN : KEYBOARD_LAYOUTS.ENGLISH}
            onCharacterClick={onCharacterClick}
            onBackspaceClick={onBackspaceClick}
          />
        </div>
      )}
    </form>
  );
};
