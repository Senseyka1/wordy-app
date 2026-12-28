import { Heading, Link, Text } from "@chakra-ui/react";
import { Link as RouterLink, useParams } from "react-router";
import { useCollection } from "@/hooks/useCollection";
import { ROUTES } from "@/routes";
import { CollectionHeader } from "./components/CollectionHeader/CollectionHeader";
import { WordList } from "./components/WordList/WordList";
import { renderBackIcon } from "./renders";
import styles from "./CollectionPage.module.scss";

export const CollectionPage = () => {
  const { collectionId = "" } = useParams();
  const { data: collection, isError } = useCollection(collectionId);

  return (
    <div className={styles.page}>
      <Link asChild gap="8px" fontSize="18px" fontWeight="500" justifySelf="start">
        <RouterLink to={ROUTES.COLLECTIONS}>{renderBackIcon()}Назад</RouterLink>
      </Link>
      {collection && (
        <>
          <CollectionHeader key={`header-${collection.id}`} collection={collection} />
          <WordList key={`words-${collection.id}`} words={collection.words} />
        </>
      )}
      {collection === null && (
        <Heading as="h1" size="3xl">
          Такого набору немає
        </Heading>
      )}
      {isError && <Text color="fg.muted">Не вдалося завантажити набір. Онови сторінку.</Text>}
    </div>
  );
};
