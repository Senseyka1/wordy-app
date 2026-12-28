import { Box, Heading, Link, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router";
import { NewWordForm } from "@/components/NewWordForm/NewWordForm";
import { useCollections } from "@/hooks/useCollections";
import { ROUTES } from "@/routes";
import styles from "./AddWordForm.module.scss";

export const AddWordForm = () => {
  const { data: collections = [], isSuccess } = useCollections();

  const hasNoCollections = isSuccess && collections.length === 0;

  return (
    <Box
      as="section"
      layerStyle="panel"
      className={styles.section}
      aria-labelledby="add-word-title"
    >
      <Heading as="h2" id="add-word-title">
        Додати слово
      </Heading>
      {hasNoCollections ? (
        <Text color="fg.muted">
          Спочатку{" "}
          <Link asChild variant="underline">
            <RouterLink to={ROUTES.COLLECTIONS}>створи набір</RouterLink>
          </Link>
          , у який додаватимеш слова.
        </Text>
      ) : (
        <NewWordForm collections={collections} />
      )}
    </Box>
  );
};
