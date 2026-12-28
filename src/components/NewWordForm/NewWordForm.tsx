import { useState } from "react";
import { createWord } from "@/api/dictionaryApi";
import type { Collection, Word } from "@/api/types";
import { WordForm } from "@/components/WordForm/WordForm";
import { useDictionaryMutation } from "@/hooks/useDictionaryMutation";
import { getInitialValues, getSuccessMessage } from "./helpers";
import styles from "./NewWordForm.module.scss";

type NewWordFormProps = {
  collectionId?: Collection["id"];
  collections?: Collection[];
  onClose?: () => void;
};

export const NewWordForm = ({ collectionId, collections, onClose }: NewWordFormProps) => {
  const [lastCreatedWord, setLastCreatedWord] = useState<Word | null>(null);
  const { mutate, error, isPending, reset } = useDictionaryMutation({
    mutationFn: createWord,
    onSaved: onClose ?? setLastCreatedWord,
  });

  return (
    <div className={styles.container}>
      <WordForm
        key={lastCreatedWord?.id}
        initialValues={getInitialValues(collectionId ?? lastCreatedWord?.collectionId)}
        collections={collections}
        submitTitle="Додати"
        isPending={isPending}
        isTermFocused={Boolean(lastCreatedWord)}
        error={error}
        onEdit={reset}
        onSubmit={mutate}
        onCancel={onClose}
      />
      <p role="status" className={styles.status}>
        {lastCreatedWord && !error && getSuccessMessage(lastCreatedWord)}
      </p>
    </div>
  );
};
