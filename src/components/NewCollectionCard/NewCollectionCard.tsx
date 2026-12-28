import { Button, Heading, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { createCollection } from "@/api/collectionsApi";
import { CollectionForm } from "@/components/CollectionForm/CollectionForm";
import { FormDialog } from "@/components/FormDialog/FormDialog";
import { useDictionaryMutation } from "@/hooks/useDictionaryMutation";
import { getCollectionPath } from "@/routes";
import { renderPlusIcon } from "./renders";
import styles from "./NewCollectionCard.module.scss";

export const NewCollectionCard = () => {
  const navigate = useNavigate();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { mutate, error, isPending, reset } = useDictionaryMutation({
    mutationFn: createCollection,
    onSaved: ({ id }) => navigate(getCollectionPath(id)),
  });

  const onClose = () => {
    setIsFormOpen(false);
    reset();
  };

  return (
    <div className={styles.card}>
      <div className={styles.cover}>
        <span className={styles.plus}>{renderPlusIcon()}</span>
      </div>
      <div className={styles.content}>
        <Heading as="h2" size="xl" color="fg.muted">
          Новий набір
        </Heading>
        <Text color="fg.muted">Створи набір власноруч</Text>
        <Button
          type="button"
          size="sm"
          className={styles.action}
          onClick={() => setIsFormOpen(true)}
        >
          Створити
        </Button>
      </div>
      <FormDialog title="Новий набір" isOpen={isFormOpen} onClose={onClose}>
        <CollectionForm
          submitTitle="Створити"
          isPending={isPending}
          error={error}
          onEdit={reset}
          onSubmit={mutate}
          onCancel={onClose}
        />
      </FormDialog>
    </div>
  );
};
