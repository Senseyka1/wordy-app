import { Button, Dialog, Portal, Text } from "@chakra-ui/react";

type ConfirmDialogProps = {
  title: string;
  message: string;
  confirmTitle: string;
  isOpen: boolean;
  isPending: boolean;
  isError: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export const ConfirmDialog = ({
  title,
  message,
  confirmTitle,
  isOpen,
  isPending,
  isError,
  onConfirm,
  onClose,
}: ConfirmDialogProps) => (
  <Dialog.Root
    role="alertdialog"
    closeOnInteractOutside
    placement="center"
    open={isOpen}
    lazyMount
    unmountOnExit
    onOpenChange={onClose}
  >
    <Portal>
      <Dialog.Backdrop />
      <Dialog.Positioner px="16px">
        <Dialog.Content maxW="460px">
          <Dialog.Header>
            <Dialog.Title overflowWrap="anywhere">{title}</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>
            <Dialog.Description>{message}</Dialog.Description>
            {isError && (
              <Text role="alert" color="fg.error">
                Не вдалося видалити. Спробуй ще раз.
              </Text>
            )}
          </Dialog.Body>
          <Dialog.Footer flexWrap="wrap">
            <Dialog.ActionTrigger asChild>
              <Button variant="subtle" colorPalette="gray">
                Скасувати
              </Button>
            </Dialog.ActionTrigger>
            <Button colorPalette="red" disabled={isPending} onClick={onConfirm}>
              {confirmTitle}
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
