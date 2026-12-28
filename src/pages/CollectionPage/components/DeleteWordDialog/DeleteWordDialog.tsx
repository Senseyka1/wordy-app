import { deleteWord } from "@/api/dictionaryApi";
import type { Word } from "@/api/types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import { useDictionaryMutation } from "@/hooks/useDictionaryMutation";

type DeleteWordDialogProps = {
  word: Word;
  isOpen: boolean;
  onClose: () => void;
};

export const DeleteWordDialog = ({
  word: { id, term },
  isOpen,
  onClose,
}: DeleteWordDialogProps) => {
  const { mutate, isPending, isError, reset } = useDictionaryMutation({
    mutationFn: deleteWord,
    onSaved: onClose,
  });

  const onDialogClose = () => {
    reset();
    onClose();
  };

  return (
    <ConfirmDialog
      isOpen={isOpen}
      title={`Видалити слово «${term}»?`}
      message="Слово і прогрес за ним зникнуть. Повернути їх не можна."
      confirmTitle="Видалити слово"
      isPending={isPending}
      isError={isError}
      onConfirm={() => mutate(id)}
      onClose={onDialogClose}
    />
  );
};
