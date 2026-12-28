import { IconButton, Menu, Portal } from "@chakra-ui/react";
import { useState } from "react";
import type { ValueOf } from "type-fest";
import type { Collection } from "@/api/types";
import { DeleteCollectionDialog } from "@/components/DeleteCollectionDialog/DeleteCollectionDialog";
import { EditCollectionDialog } from "@/components/EditCollectionDialog/EditCollectionDialog";
import { MENU_MODES } from "./constants";
import { renderMenuIcon } from "./renders";

type CollectionMenuProps = {
  collection: Collection;
  wordsCount: number;
  onDeleted?: () => void;
};

export const CollectionMenu = ({ collection, wordsCount, onDeleted }: CollectionMenuProps) => {
  const [mode, setMode] = useState<ValueOf<typeof MENU_MODES>>(MENU_MODES.CLOSED);

  const onClose = () => setMode(MENU_MODES.CLOSED);

  return (
    <>
      <Menu.Root positioning={{ placement: "bottom-end" }}>
        <Menu.Trigger asChild>
          <IconButton
            type="button"
            variant="ghost"
            size="sm"
            colorPalette="gray"
            color="fg.muted"
            aria-label={`Дії з набором «${collection.title}»`}
          >
            {renderMenuIcon()}
          </IconButton>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content outline="none" borderRadius="control">
              <Menu.Item
                value={MENU_MODES.EDIT}
                p="10px"
                fontSize="16px"
                cursor="pointer"
                onSelect={() => setMode(MENU_MODES.EDIT)}
              >
                Редагувати
              </Menu.Item>
              <Menu.Item
                value={MENU_MODES.DELETE}
                p="10px"
                fontSize="16px"
                color="var(--color-coral)"
                cursor="pointer"
                onSelect={() => setMode(MENU_MODES.DELETE)}
              >
                Видалити
              </Menu.Item>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
      <EditCollectionDialog
        collection={collection}
        isOpen={mode === MENU_MODES.EDIT}
        onClose={onClose}
      />
      <DeleteCollectionDialog
        collection={collection}
        wordsCount={wordsCount}
        isOpen={mode === MENU_MODES.DELETE}
        onClose={onClose}
        onDeleted={onDeleted}
      />
    </>
  );
};
