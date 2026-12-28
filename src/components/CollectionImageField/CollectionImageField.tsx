import { Button, Text } from "@chakra-ui/react";
import { type ChangeEvent, useRef } from "react";
import type { Collection } from "@/api/types";
import { renderCollectionCover } from "@/utils/renders";
import { renderImageIcon } from "./renders";
import styles from "./CollectionImageField.module.scss";

type CollectionImageFieldProps = Pick<Collection, "title" | "image"> & {
  isPending: boolean;
  isError: boolean;
  onFileSelect: (file: File) => void;
  onRemove: () => void;
};

export const CollectionImageField = ({
  title,
  image,
  isPending,
  isError,
  onFileSelect,
  onRemove,
}: CollectionImageFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const onFileChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    const [file] = target.files ?? [];

    if (file) onFileSelect(file);
    target.value = "";
  };

  return (
    <div role="group" aria-label="Картинка набору" className={styles.field}>
      <div className={styles.cover}>
        {image || title.trim() ? (
          renderCollectionCover({ title, image })
        ) : (
          <span className={styles.placeholder}>{renderImageIcon()}</span>
        )}
      </div>
      <div className={styles.controls}>
        <Text fontSize="15px" fontWeight="500">
          Картинка набору
        </Text>
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={onFileChange} />
        <div className={styles.actions}>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={isPending}
            onClick={() => inputRef.current?.click()}
          >
            {image ? "Замінити" : "Обрати картинку"}
          </Button>
          {image && (
            <Button type="button" size="sm" variant="ghost" colorPalette="gray" onClick={onRemove}>
              Прибрати
            </Button>
          )}
        </div>
      </div>
      {isError && (
        <Text role="alert" color="fg.error" className={styles.error}>
          Не вдалося відкрити картинку. Спробуй файл JPG або PNG.
        </Text>
      )}
    </div>
  );
};
