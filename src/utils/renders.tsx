import { Badge, Button, type ButtonProps, Center, Image, Progress } from "@chakra-ui/react";
import { Link } from "react-router";
import type { Collection, PartOfSpeech, Word } from "@/api/types";
import { getLearningPath, getTrainingPath } from "@/routes";
import { PART_OF_SPEECH_COLORS } from "./partsOfSpeech";
import { WORD_STATUS_COLORS, WORD_STATUS_TITLES } from "./wordStatuses";

type ProgressOptions = {
  value: number;
  max: number;
  label: string;
  trackColor?: string;
};

export const renderProgress = ({ value, max, label, trackColor }: ProgressOptions) => (
  <Progress.Root value={Math.min(value, max)} max={max || 1} size="sm" shape="full" width="100%">
    <Progress.Track aria-label={label} bgColor={trackColor}>
      <Progress.Range />
    </Progress.Track>
  </Progress.Root>
);

export const renderWordStatus = (status: Word["status"]) => (
  <Badge
    {...WORD_STATUS_COLORS[status]}
    borderRadius="full"
    boxShadow="var(--badge-shadow)"
    px="16px"
    py="4px"
    fontSize="15px"
    fontWeight="700"
    lineHeight="1.6"
  >
    {WORD_STATUS_TITLES[status]}
  </Badge>
);

export const renderCollectionCover = ({ title, image }: Pick<Collection, "title" | "image">) =>
  image ? (
    <Image src={image} alt="" boxSize="100%" borderRadius="16px" objectFit="cover" />
  ) : (
    <Center
      aria-hidden="true"
      boxSize="100%"
      borderRadius="16px"
      bg="var(--color-marker)"
      fontSize="40px"
      fontWeight="600"
      lineHeight="1"
    >
      {title.trim().charAt(0).toUpperCase()}
    </Center>
  );

type TrainingActionsOptions = Pick<Collection, "id" | "title"> & {
  newCount: number;
  trainingCount: number;
  size?: ButtonProps["size"];
};

export const renderTrainingActions = ({
  id,
  title,
  newCount,
  trainingCount,
  size,
}: TrainingActionsOptions) => (
  <>
    <Button
      asChild={newCount > 0}
      size={size}
      variant="outline"
      borderWidth="2px"
      borderColor="colorPalette.solid"
      disabled={newCount === 0}
    >
      {newCount > 0 ? (
        <Link to={getLearningPath(id)} aria-label={`Вчити нові слова набору «${title}»`}>
          Вчити
        </Link>
      ) : (
        "Вчити"
      )}
    </Button>
    <Button asChild={trainingCount > 0} size={size} disabled={trainingCount === 0}>
      {trainingCount > 0 ? (
        <Link to={getTrainingPath(id)} aria-label={`Тренувати набір «${title}»`}>
          Тренувати
        </Link>
      ) : (
        "Тренувати"
      )}
    </Button>
  </>
);

export const renderPartOfSpeech = (partOfSpeech: PartOfSpeech) => (
  <Badge
    key={partOfSpeech}
    lang="en"
    px="var(--badge-padding)"
    py="3px"
    borderRadius="var(--badge-radius)"
    boxShadow="var(--badge-shadow)"
    bg={`color-mix(in srgb, ${PART_OF_SPEECH_COLORS[partOfSpeech]} var(--badge-tint), var(--badge-ground))`}
    color={`color-mix(in srgb, ${PART_OF_SPEECH_COLORS[partOfSpeech]} 35%, var(--color-ink))`}
    fontSize="14px"
    fontWeight="600"
    lineHeight="1.2"
  >
    {partOfSpeech}
  </Badge>
);
