import { updateWord } from "@/api/dictionaryApi";
import type { NewWord, Word } from "@/api/types";
import { FormDialog } from "@/components/FormDialog/FormDialog";
import { WordForm } from "@/components/WordForm/WordForm";
import { useDictionaryMutation } from "@/hooks/useDictionaryMutation";

type EditWordDialogProps = {
  word: Word;
  isOpen: boolean;
  onClose: () => void;
};

export const EditWordDialog = ({ word, isOpen, onClose }: EditWordDialogProps) => {
  const { mutate, error, isPending, reset } = useDictionaryMutation({
    mutationFn: updateWord,
    onSaved: onClose,
  });

  const onDialogClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (updatedWord: NewWord) => mutate({ id: word.id, ...updatedWord });

  return (
    <FormDialog title="Редагувати слово" isOpen={isOpen} onClose={onDialogClose}>
      <WordForm
        initialValues={word}
        submitTitle="Зберегти"
        isPending={isPending}
        isTermFocused={false}
        error={error}
        onEdit={reset}
        onSubmit={onSubmit}
        onCancel={onDialogClose}
      />
    </FormDialog>
  );
};
