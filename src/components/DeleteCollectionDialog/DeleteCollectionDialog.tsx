import { deleteCollection } from "@/api/collectionsApi";
import type { Collection } from "@/api/types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import { useDictionaryMutation } from "@/hooks/useDictionaryMutation";
import { getDeleteMessage } from "./helpers";

type DeleteCollectionDialogProps = {
  collection: Collection;
  wordsCount: number;
  isOpen: boolean;
  onClose: () => void;
  onDeleted?: () => void;
};

export const DeleteCollectionDialog = ({
  collection: { id, title },
  wordsCount,
  isOpen,
  onClose,
  onDeleted,
}: DeleteCollectionDialogProps) => {
  const { mutate, isPending, isError, reset } = useDictionaryMutation({
    mutationFn: deleteCollection,
    onSaved: onDeleted,
  });

  const onDialogClose = () => {
    reset();
    onClose();
  };

  return (
    <ConfirmDialog
      isOpen={isOpen}
      title={`Видалити набір «${title}»?`}
      message={getDeleteMessage(wordsCount)}
      confirmTitle="Видалити набір"
      isPending={isPending}
      isError={isError}
      onConfirm={() => mutate(id)}
      onClose={onDialogClose}
    />
  );
};
