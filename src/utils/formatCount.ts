type PluralForms = {
  one: string;
  few: string;
  many: string;
};

export const WORD_FORMS = { one: "слово", few: "слова", many: "слів" };
export const DAY_FORMS = { one: "день", few: "дні", many: "днів" };
export const COLLECTION_FORMS = { one: "набір", few: "набори", many: "наборів" };
export const FREE_SLOT_FORMS = { one: "вільне місце", few: "вільні місця", many: "вільних місць" };

export const getPluralForm = (count: number, { one, few, many }: PluralForms) => {
  const rule = new Intl.PluralRules("uk").select(count);

  if (rule === "one") return one;
  if (rule === "few") return few;
  return many;
};

export const formatCount = (count: number, forms: PluralForms) =>
  `${count} ${getPluralForm(count, forms)}`;
