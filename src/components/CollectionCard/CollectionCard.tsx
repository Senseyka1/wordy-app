import { Button, Heading, Text } from "@chakra-ui/react";
import { Link } from "react-router";
import type { CollectionSummary } from "@/api/types";
import { CollectionMenu } from "@/components/CollectionMenu/CollectionMenu";
import { getCollectionPath } from "@/routes";
import { renderCollectionCover, renderTrainingActions } from "@/utils/renders";
import styles from "./CollectionCard.module.scss";

type CollectionCardProps = {
  collection: CollectionSummary;
};

export const CollectionCard = ({ collection }: CollectionCardProps) => {
  const { id, title, wordsCount, newCount, trainingCount, learnedCount } = collection;

  return (
    <article className={styles.card}>
      <div className={styles.cover}>{renderCollectionCover(collection)}</div>
      <div className={styles.content}>
        <Heading as="h2" size="xl" className={styles.title}>
          <Link to={getCollectionPath(id)} className={styles.link}>
            {title}
          </Link>
        </Heading>
        <Text color="fg.muted">
          {learnedCount} / {wordsCount} вивчено
        </Text>
        <div className={styles.actions}>
          {wordsCount > 0 ? (
            renderTrainingActions({
              id,
              title,
              newCount,
              trainingCount,
              size: "sm",
            })
          ) : (
            <Button
              asChild
              size="sm"
              variant="outline"
              borderWidth="2px"
              borderColor="colorPalette.solid"
            >
              <Link to={getCollectionPath(id)} aria-label={`Додати слова в набір «${title}»`}>
                Додати слова
              </Link>
            </Button>
          )}
        </div>
      </div>
      <div className={styles.menu}>
        <CollectionMenu collection={collection} wordsCount={wordsCount} />
      </div>
    </article>
  );
};
