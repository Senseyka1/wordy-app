export const shuffle = <Item>(items: Item[]) =>
  items
    .map((item) => ({ item, order: Math.random() }))
    .sort((first, second) => first.order - second.order)
    .map(({ item }) => item);
