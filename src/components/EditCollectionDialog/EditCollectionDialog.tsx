import { updateCollection } from "@/api/collectionsApi";
import type { Collection, NewCollection } from "@/api/types";
import { CollectionForm } from "@/components/CollectionForm/CollectionForm";
import { FormDialog } from "@/components/FormDialog/FormDialog";
import { useDictionaryMutation } from "@/hooks/useDictionaryMutation";

type EditCollectionDialogProps = {
  collection: Collection;
  isOpen: boolean;
  onClose: () => void;
};

export const EditCollectionDialog = ({
  collection: { id, title, image },
  isOpen,
  onClose,
}: EditCollectionDialogProps) => {
  const { mutate, error, isPending, reset } = useDictionaryMutation({
    mutationFn: updateCollection,
    onSaved: onClose,
  });

  const onDialogClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (collection: NewCollection) => mutate({ id, ...collection });

  return (
    <FormDialog title="Редагувати набір" isOpen={isOpen} onClose={onDialogClose}>
      <CollectionForm
        initialCollection={{ title, image }}
        submitTitle="Зберегти"
        isPending={isPending}
        error={error}
        onEdit={reset}
        onSubmit={onSubmit}
        onCancel={onDialogClose}
      />
    </FormDialog>
  );
};
