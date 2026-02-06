export const round = (n) => Math.round(n * 100) / 100;

export const recalcTotals = (node) => {
  if (!node.children?.length) return node.value;
  const sum = node.children.reduce((a, c) => a + recalcTotals(c), 0);
  node.value = round(sum);
  return node.value;
};

export const attachOriginals = (node) => {
  node.originalValue = node.value;
  node.children?.forEach(attachOriginals);
};
