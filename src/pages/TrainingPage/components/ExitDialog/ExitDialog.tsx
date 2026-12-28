import { Button, Dialog, Portal } from "@chakra-ui/react";
import type { DailyPlan } from "@/api/types";
import { renderCloseIcon } from "../../renders";
import { getGoalMessage } from "./helpers";
import { renderBrokenHeartIcon } from "./renders";
import styles from "./ExitDialog.module.scss";

type ExitDialogProps = {
  goal: DailyPlan["goal"];
  completedCount: DailyPlan["completedCount"];
  isOpen: boolean;
  onExit: () => void;
  onClose: () => void;
};

export const ExitDialog = ({ goal, completedCount, isOpen, onExit, onClose }: ExitDialogProps) => (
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
      <Dialog.Backdrop background="blackAlpha.700" />
      <Dialog.Positioner px="16px">
        <Dialog.Content maxW="520px" className={styles.content}>
          <span className={styles.icon}>{renderBrokenHeartIcon()}</span>
          <Dialog.Title>Вийти з тренування?</Dialog.Title>
          <Dialog.Description fontSize="17px">
            {getGoalMessage(goal, completedCount)}
          </Dialog.Description>
          <div className={styles.actions}>
            <Dialog.ActionTrigger asChild>
              <Button type="button">Продовжити</Button>
            </Dialog.ActionTrigger>
            <Button
              type="button"
              variant="outline"
              borderWidth="2px"
              borderColor="colorPalette.solid"
              onClick={onExit}
            >
              Завершити
            </Button>
          </div>
          <button
            type="button"
            className={styles.close}
            aria-label="Закрити вікно"
            onClick={onClose}
          >
            {renderCloseIcon()}
          </button>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
