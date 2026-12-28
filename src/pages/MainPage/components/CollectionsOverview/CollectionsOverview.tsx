import { Heading, Link } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router";
import { CollectionList } from "@/components/CollectionList/CollectionList";
import { ROUTES } from "@/routes";
import styles from "./CollectionsOverview.module.scss";

export const CollectionsOverview = () => (
  <section className={styles.overview} aria-labelledby="collections-title">
    <div className={styles.header}>
      <Heading as="h2" id="collections-title">
        Мої набори
      </Heading>
      <Link asChild variant="underline" fontWeight="600">
        <RouterLink to={ROUTES.COLLECTIONS}>Усі набори</RouterLink>
      </Link>
    </div>
    <CollectionList />
  </section>
);
