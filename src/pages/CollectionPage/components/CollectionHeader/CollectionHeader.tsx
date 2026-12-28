import { Button, Heading, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { WORD_STATUSES } from "@/api/constants";
import type { CollectionDetails } from "@/api/types";
import { CollectionMenu } from "@/components/CollectionMenu/CollectionMenu";
import { ROUTES } from "@/routes";
import { formatCount, WORD_FORMS } from "@/utils/formatCount";
import { renderCollectionCover, renderTrainingActions } from "@/utils/renders";
import { AddWordDialog } from "../AddWordDialog/AddWordDialog";
import { renderAddIcon } from "./renders";
import styles from "./CollectionHeader.module.scss";

type CollectionHeaderProps = {
  collection: CollectionDetails;
};

export const CollectionHeader = ({ collection }: CollectionHeaderProps) => {
  const { id, title, words, trainingCount } = collection;
  const navigate = useNavigate();
  const [isAddWordOpen, setIsAddWordOpen] = useState(false);

  const newCount = words.filter(({ status }) => status === WORD_STATUSES.NEW).length;

  const onDeleted = () => navigate(ROUTES.COLLECTIONS, { replace: true });

  return (
    <header className={styles.header}>
      <div className={styles.cover}>{renderCollectionCover(collection)}</div>
      <div className={styles.info}>
        <Heading as="h1" size="3xl">
          {title}
        </Heading>
        <Text color="fg.muted">{formatCount(words.length, WORD_FORMS)}</Text>
      </div>
      <div className={styles.actions}>
        {words.length > 0 && renderTrainingActions({ id, title, newCount, trainingCount })}
        <Button
          type="button"
          variant="outline"
          bg="bg.panel"
          px={{ base: "16px", md: "24px" }}
          borderWidth="2px"
          borderColor="colorPalette.solid"
          _icon={{ boxSize: "24px" }}
          _hover={{ bg: "var(--color-status-learned-ground)" }}
          onClick={() => setIsAddWordOpen(true)}
        >
          {renderAddIcon()}
          Додати слово
        </Button>
        <CollectionMenu collection={collection} wordsCount={words.length} onDeleted={onDeleted} />
      </div>
      <AddWordDialog
        collectionId={id}
        isOpen={isAddWordOpen}
        onClose={() => setIsAddWordOpen(false)}
      />
    </header>
  );
};
