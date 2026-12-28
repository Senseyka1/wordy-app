import { Heading, Text } from "@chakra-ui/react";
import { CollectionList } from "@/components/CollectionList/CollectionList";
import { useCollections } from "@/hooks/useCollections";
import { getCollectionsSummary } from "./helpers";
import styles from "./CollectionsPage.module.scss";

export const CollectionsPage = () => {
  const { data: collections } = useCollections();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Heading as="h1" size="3xl">
          Набори
        </Heading>
        {collections && <Text color="fg.muted">{getCollectionsSummary(collections)}</Text>}
      </header>
      <CollectionList />
    </div>
  );
};
