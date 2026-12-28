import { Button, Field, Input, Text } from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { type ChangeEvent, type FormEvent, useId, useState } from "react";
import type { NewCollection } from "@/api/types";
import { CollectionImageField } from "@/components/CollectionImageField/CollectionImageField";
import { getErrorMessage } from "@/utils/errorMessages";
import { EMPTY_COLLECTION, TITLE_MAX_LENGTH } from "./constants";
import { readSquareImage } from "./helpers";
import styles from "./CollectionForm.module.scss";

type CollectionFormProps = {
  initialCollection?: NewCollection;
  submitTitle: string;
  isPending: boolean;
  error: Error | null;
  onEdit: () => void;
  onSubmit: (collection: NewCollection) => void;
  onCancel: () => void;
};

export const CollectionForm = ({
  initialCollection = EMPTY_COLLECTION,
  submitTitle,
  isPending,
  error,
  onEdit,
  onSubmit,
  onCancel,
}: CollectionFormProps) => {
  const [collection, setCollection] = useState(initialCollection);
  const errorId = useId();

  const onTitleChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    setCollection((current) => ({ ...current, title: target.value }));
    onEdit();
  };

  const onImageChange = (image: NewCollection["image"]) => {
    setCollection((current) => ({ ...current, image }));
    onEdit();
  };

  const {
    mutate: readImage,
    isPending: isImagePending,
    isError: isImageError,
  } = useMutation({
    mutationFn: readSquareImage,
    onSuccess: onImageChange,
  });

  const title = collection.title.trim();
  const isSubmitDisabled = isPending || isImagePending || !title;

  const onFormSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!isSubmitDisabled) onSubmit({ ...collection, title });
  };

  return (
    <form className={styles.form} onSubmit={onFormSubmit}>
      <CollectionImageField
        {...collection}
        isPending={isImagePending}
        isError={isImageError}
        onFileSelect={readImage}
        onRemove={() => onImageChange(undefined)}
      />
      <Field.Root invalid={Boolean(error)}>
        <Field.Label>Назва набору</Field.Label>
        <Input
          value={collection.title}
          maxLength={TITLE_MAX_LENGTH}
          placeholder="Наприклад, Їжа та напої"
          autoComplete="off"
          aria-describedby={errorId}
          onChange={onTitleChange}
        />
      </Field.Root>
      <Text id={errorId} role="alert" color="fg.error" className={styles.error}>
        {error && getErrorMessage(error)}
      </Text>
      <div className={styles.actions}>
        <Button type="submit" flexGrow={1} disabled={isSubmitDisabled}>
          {submitTitle}
        </Button>
        <Button type="button" variant="subtle" colorPalette="gray" onClick={onCancel}>
          Скасувати
        </Button>
      </div>
    </form>
  );
};
