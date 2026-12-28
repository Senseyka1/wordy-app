import { Dialog, Portal } from "@chakra-ui/react";
import type { ReactNode } from "react";

type FormDialogProps = {
  title: string;
  isOpen: boolean;
  children: ReactNode;
  onClose: () => void;
};

export const FormDialog = ({ title, isOpen, children, onClose }: FormDialogProps) => (
  <Dialog.Root placement="center" open={isOpen} lazyMount unmountOnExit onOpenChange={onClose}>
    <Portal>
      <Dialog.Backdrop />
      <Dialog.Positioner px="16px">
        <Dialog.Content maxW="460px">
          <Dialog.Header>
            <Dialog.Title>{title}</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>{children}</Dialog.Body>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
