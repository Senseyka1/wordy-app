type Difference = {
  text: string;
  isMatched: boolean;
};

const normalizeCharacter = (character: string) =>
  character.toLowerCase().replace(/\s/, " ").replace(/[’ʼ`]/, "'");

const getCharacters = (text: string) => [...text.trim()];

export const normalizeAnswer = (text: string) =>
  getCharacters(text).map(normalizeCharacter).join("");

const buildDistances = (answer: string[], term: string[]) => {
  const distances = Array.from({ length: answer.length + 1 }, (_, answerIndex) =>
    Array.from(
      { length: term.length + 1 },
      (_, termIndex) => answer.length - answerIndex + term.length - termIndex,
    ),
  );

  for (let answerIndex = answer.length - 1; answerIndex >= 0; answerIndex--) {
    for (let termIndex = term.length - 1; termIndex >= 0; termIndex--) {
      const replacementCost = answer[answerIndex] === term[termIndex] ? 0 : 1;

      distances[answerIndex][termIndex] = Math.min(
        distances[answerIndex + 1][termIndex + 1] + replacementCost,
        distances[answerIndex + 1][termIndex] + 1,
        distances[answerIndex][termIndex + 1] + 1,
      );
    }
  }

  return distances;
};

const appendCharacter = (differences: Difference[], text: string, isMatched: boolean) => {
  const lastDifference = differences.at(-1);

  if (lastDifference?.isMatched === isMatched) {
    lastDifference.text += text;
    return;
  }

  differences.push({ text, isMatched });
};

export const compareAnswer = (answer: string, term: string) => {
  const answerCharacters = getCharacters(answer);
  const termCharacters = getCharacters(term);
  const normalizedAnswer = answerCharacters.map(normalizeCharacter);
  const normalizedTerm = termCharacters.map(normalizeCharacter);
  const distances = buildDistances(normalizedAnswer, normalizedTerm);
  const answerDifferences: Difference[] = [];
  const termDifferences: Difference[] = [];
  let answerIndex = 0;
  let termIndex = 0;

  while (answerIndex < answerCharacters.length && termIndex < termCharacters.length) {
    const distance = distances[answerIndex][termIndex];
    const isMatched = normalizedAnswer[answerIndex] === normalizedTerm[termIndex];
    const isPaired = isMatched || distance === distances[answerIndex + 1][termIndex + 1] + 1;
    const isExtra = !isPaired && distance === distances[answerIndex + 1][termIndex] + 1;

    if (isPaired || isExtra) {
      appendCharacter(answerDifferences, answerCharacters[answerIndex], isMatched);
      answerIndex++;
    }

    if (!isExtra) {
      appendCharacter(termDifferences, termCharacters[termIndex], isMatched);
      termIndex++;
    }
  }

  answerCharacters
    .slice(answerIndex)
    .forEach((character) => appendCharacter(answerDifferences, character, false));
  termCharacters
    .slice(termIndex)
    .forEach((character) => appendCharacter(termDifferences, character, false));

  return { answerDifferences, termDifferences };
};
