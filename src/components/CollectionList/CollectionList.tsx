import { Text } from "@chakra-ui/react";
import { CollectionCard } from "@/components/CollectionCard/CollectionCard";
import { NewCollectionCard } from "@/components/NewCollectionCard/NewCollectionCard";
import { useCollections } from "@/hooks/useCollections";
import styles from "./CollectionList.module.scss";

export const CollectionList = () => {
  const { data: collections, isError } = useCollections();

  return (
    <>
      <ul className={styles.list}>
        <li className={styles.item}>
          <NewCollectionCard />
        </li>
        {collections?.map((collection) => (
          <li key={collection.id} className={styles.item}>
            <CollectionCard collection={collection} />
          </li>
        ))}
      </ul>
      {isError && <Text color="fg.muted">Не вдалося завантажити набори. Онови сторінку.</Text>}
    </>
  );
};
