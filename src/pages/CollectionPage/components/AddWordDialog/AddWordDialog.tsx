import type { Collection } from "@/api/types";
import { FormDialog } from "@/components/FormDialog/FormDialog";
import { NewWordForm } from "@/components/NewWordForm/NewWordForm";

type AddWordDialogProps = {
  collectionId: Collection["id"];
  isOpen: boolean;
  onClose: () => void;
};

export const AddWordDialog = ({ collectionId, isOpen, onClose }: AddWordDialogProps) => (
  <FormDialog title="Додати слово" isOpen={isOpen} onClose={onClose}>
    <NewWordForm collectionId={collectionId} onClose={onClose} />
  </FormDialog>
);
